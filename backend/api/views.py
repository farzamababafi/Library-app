from rest_framework import viewsets
from rest_framework.exceptions import ValidationError
from rest_framework.generics import CreateAPIView
from rest_framework.permissions import IsAuthenticated, AllowAny, IsAdminUser,SAFE_METHODS
from .models import Publisher, Author,Transaction, Book
from django.contrib.auth.models import User
from api.filters import  InStockFilterBackend, BookFilter, TransactionFilter
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework import filters
from django.db import transaction
from .serializers import (AuthorSerializer ,
                          BookSerializer ,
                          BookWithDetailSerializer,
                          PublisherSerializer,
                          TransactionSerializer,
                          AuthorWithBooksSerializer,
                          PublisherWithBooksSerializer,
                          TransactionListSerializer,
                          UserSerializer)

from rest_framework.parsers import MultiPartParser, FormParser
# Create your views here.
class AuthorViewSet(viewsets.ModelViewSet):
    queryset = Author.objects.prefetch_related('author_books')  
    serializer_class = AuthorSerializer
    filter_backends = [DjangoFilterBackend,
                       filters.SearchFilter,
                       filters.OrderingFilter,
                       ]
    parser_classes = (MultiPartParser, FormParser)
    search_fields=['first_name','last_name']#?search=full_name
    def get_permissions(self):
        self.permission_classes= [IsAdminUser]
        if self.request.method in SAFE_METHODS:
            self.permission_classes= [IsAuthenticated]

        return super().get_permissions()

    def get_serializer_class(self):
        if self.action == 'list' or self.action == 'destroy' :
            # Include books when getting a single author 
            return self.serializer_class
        return AuthorWithBooksSerializer

class PublisherViewSet(viewsets.ModelViewSet):
    queryset = Publisher.objects.prefetch_related('publisher_books')
    serializer_class = PublisherSerializer
    filter_backends = [DjangoFilterBackend,
                       filters.SearchFilter,
                       filters.OrderingFilter,
                       ]
    search_fields=['name']#?search=title
    ordering_fields=['name' ,'founded_year']
    def get_permissions(self):
        self.permission_classes= [IsAdminUser]
        if self.request.method in SAFE_METHODS:
            self.permission_classes= [IsAuthenticated]

        return super().get_permissions()
    def get_serializer_class(self):
        if self.action == 'list' or self.action == 'destroy' :
            # Include books when getting a single author  
            return self.serializer_class
        return PublisherWithBooksSerializer
        

class BookViewSet(viewsets.ModelViewSet):
    queryset = Book.objects.select_related('author', 'publisher')  # direct FK fields
    serializer_class = BookSerializer
    filterset_class = BookFilter
    filter_backends = [DjangoFilterBackend,
                       filters.SearchFilter,
                       filters.OrderingFilter,
                     #  InStockFilterBackend #automatically filter out the stock
                       ]
    search_fields=['title']#?search=title
    ordering_fields=['title','price', 'is_available','created_at']#?ordering=price
        
    def get_permissions(self):
        self.permission_classes= [IsAdminUser]
        if self.request.method in SAFE_METHODS:
            self.permission_classes= [IsAuthenticated]

        return super().get_permissions()
    def get_serializer_class(self):
        if self.action == 'list' or self.action == 'destroy' :
            # Include books when getting a single author
            return self.serializer_class
        return BookWithDetailSerializer
    

class TransactionViewSet(viewsets.ModelViewSet):
    queryset = Transaction.objects.select_related('user').prefetch_related('items__book')  # prefetch books through transaction items 
    serializer_class = TransactionSerializer
    permission_classes = [IsAuthenticated]
    filterset_class= TransactionFilter
    filter_backends = [DjangoFilterBackend,
                       filters.OrderingFilter,
                       ]
    ordering_fields=['transaction_date', 'item_subtotal','status']#?ordering=price
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)
    def get_queryset(self):
        user = self.request.user
        return Transaction.objects.filter(user=user).order_by('-transaction_date')
    def get_serializer_class(self):
        if self.action == 'list' or self.action == 'destroy' :
            # Include books when getting a single author
            return TransactionListSerializer
        return self.serializer_class
    def create(self, request, *args, **kwargs):
        items = request.data.get('items', [])

        with transaction.atomic():
            # Lock all involved books
            book_ids = [item.get('book') for item in items]
            locked_books = Book.objects.select_for_update().filter(id__in=book_ids)
            books_map = {str(book.id): book for book in locked_books}

            # Validate stock
            for item in items:
                book_id = item.get('book')
                quantity = item.get('quantity', 0)

                book = books_map.get(book_id)
                if not book:
                    raise ValidationError(f"Book with ID {book_id} does not exist.")
                if book.stock < quantity:
                    raise ValidationError(f"'{book.title}' has only {book.stock} in stock.")

            # Now safely call super(), which triggers TransactionItem.save()
            return super().create(request, *args, **kwargs)



class UserRegisterView(CreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer