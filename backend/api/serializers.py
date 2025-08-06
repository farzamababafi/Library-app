from .models import Publisher, Author,Transaction,TransactionItem, Book
from rest_framework import serializers
from django.db import transaction
from django.contrib.auth.models import User
class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["username", "password"]
        extra_kwargs = {"password": {"write_only": True}}

    def create(self, validated_data):
        return User.objects.create_user(**validated_data)

class BookWithDetailSerializer(serializers.ModelSerializer):
    is_available = serializers.SerializerMethodField()
    author_name = serializers.CharField(source = 'author.full_name', read_only= True)
    publisher_name = serializers.CharField(source = 'publisher.name', read_only= True)
    
    class Meta:
        model = Book
        fields = '__all__'
        read_only_fields = ['id','created_at']
    def get_is_available(self,object):
        return object.is_available

class BookSerializer(serializers.ModelSerializer):
    is_available = serializers.SerializerMethodField()
    class Meta:
        model = Book
        fields = ['id','title','image','price','is_available', 'created_at']
    def get_is_available(self,object):
        return object.is_available
    
class BookGetSerializer(serializers.ModelSerializer):
        publsiher_name = serializers.CharField(source = 'publisher.name')
        class Meta:
            model = Book
            fields = ['id', 'title','category','language','created_at','publsiher_name']




class AuthorSerializer(serializers.ModelSerializer):
    full_name = serializers.SerializerMethodField()
    class Meta:
        model = Author
        fields = '__all__'
        read_only_fields = ['id','created_at']
    def get_full_name(self,object):
        return object.full_name


class AuthorWithBooksSerializer(serializers.ModelSerializer):
    author_books = BookGetSerializer(many= True)
    full_name = serializers.SerializerMethodField()
    class Meta:
        model = Author
        fields = '__all__'
        read_only_fields = ['id','created_at']
    def get_full_name(self,object):
        return object.full_name




class PublisherSerializer(serializers.ModelSerializer):
    class Meta:
        model = Publisher
        fields = '__all__'
        read_only_fields = ['id','created_at']

class PublisherWithBooksSerializer(serializers.ModelSerializer):
    publisher_books = BookGetSerializer(many=True)
    class Meta:
        model = Publisher
        fields = '__all__'
        read_only_fields = ['id','created_at']

class TransactionItemSerializer(serializers.ModelSerializer):
    book_title = serializers.CharField(source = 'book.title',read_only=True)
    book_price = serializers.DecimalField(source='book.price', max_digits=10, decimal_places=2,read_only=True)
    item_subtotal = serializers.SerializerMethodField()
    quantity = serializers.IntegerField(min_value=1)

    def get_item_subtotal(self,object):
        return object.item_subtotal
    class Meta:
        model = TransactionItem
        fields = ['book_title', 'book_price', 'quantity', 'item_subtotal','id','book']
   
class TransactionSerializer(serializers.ModelSerializer):
    items = TransactionItemSerializer(many =True)
    total_price = serializers.SerializerMethodField()
    
    def get_total_price(self,obj):
        transaction_items = obj.items.all() 
        return sum(transaction_item.item_subtotal or 0 for transaction_item in transaction_items)
    class Meta:
        model = Transaction
        fields = ['id','transaction_date', 'updated_at', 'status', 'user','items','total_price']
        read_only_fields = ['id','transaction_date','total_price','user']
    def create(self, validated_data):
        items_data = validated_data.pop('items')
        
        with transaction.atomic():#<<<<<<<<<<<<<<<<<<---------------
            transaction_created = Transaction.objects.create(**validated_data)
        
            for item_data in items_data:
                TransactionItem.objects.create(transaction=transaction_created,**item_data )

        return transaction_created

    def update(self, instance, validated_data):
        items_data = validated_data.pop('items')

        with transaction.atomic():
            instance = super().update(instance, validated_data)

            if items_data is not None:
                # Clear existing items (optional, depends on requirements)
                instance.items.all().delete()

                # Recreate items with the updated data
                for item in items_data:
                    TransactionItem.objects.create(transaction=instance, **item)
        return instance

class TransactionListSerializer(serializers.ModelSerializer):
    total_price = serializers.SerializerMethodField()
    class Meta:
        model = Transaction
        fields = ['id','transaction_date', 'updated_at', 'status','total_price']
    def get_total_price(self,obj):
        transaction_items = obj.items.all() 
        return sum(transaction_item.item_subtotal or 0 for transaction_item in transaction_items)



