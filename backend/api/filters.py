import django_filters
from api.models import Book ,Transaction
from rest_framework import filters

class InStockFilterBackend(filters.BaseFilterBackend):
    def filter_queryset(self, request, queryset, view):
        if request.user.is_staff:
            return queryset  # don't filter
        return queryset.filter(stock__gt=0)
        #return queryset.exlude(stock__gt=0) does the reverse action
class BookFilter(django_filters.FilterSet):
    name = django_filters.CharFilter(lookup_expr='iexact')
    created_at = django_filters.DateFilter(field_name='created_at__date')# extracts only the date not time
    class Meta:
        model = Book
        fields = {
                'price':['exact', 'lt','gt','range'] , 
                'title':['iexact','icontains'],
                'created_at':['lt','gt', 'exact']}
# ?price__lt=15.99 ?price__gt=15.99 ?price__range=100,350

class TransactionFilter(django_filters.FilterSet):
    transaction_date = django_filters.DateFilter(field_name='transaction_date__date')# extracts only the date not time
    status = django_filters.CharFilter(lookup_expr='exact')
    
    class Meta:
        model = Transaction
        fields = {
                'status':['exact'],
                'transaction_date':['lt','gt', 'exact']}