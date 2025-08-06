from django.contrib import admin
from api.models import TransactionItem, Transaction, Author, Publisher, Book
# Register your models here.

class OrderItemInline(admin.TabularInline):
    model = TransactionItem

class OrderAdmin(admin.ModelAdmin):

    inlines =[

        OrderItemInline
    ]

admin.site.register(Transaction, OrderAdmin)
admin.site.register(TransactionItem)
admin.site.register(Author)
admin.site.register(Publisher)
admin.site.register(Book)





