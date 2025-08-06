import uuid
from django.db import models
from django.conf import settings # To access AUTH_USER_MODEL
from phonenumber_field.modelfields import PhoneNumberField
import os
from django.utils.deconstruct import deconstructible

@deconstructible
class PathAndRename:
    def __init__(self, sub_path):
        self.path = sub_path

    def __call__(self, instance, filename):
        ext = filename.split('.')[-1]
        # Set filename as a UUID
        filename = f'{uuid.uuid4()}.{ext}'
        # Return the whole path to the file
        return os.path.join(self.path, filename)

# Create your models here.
class Publisher(models.Model):
    id = models.UUIDField(primary_key = True , default = uuid.uuid4)
    name = models.CharField(max_length=50)
    address= models.CharField(max_length=200)
    website = models.URLField(null=True, unique=True)
    email = models.EmailField(null=True, unique=True)
    phone = PhoneNumberField(region='IR')  
    founded_year = models.DateField()
    created_at = models.DateField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    image =  models.ImageField(upload_to=PathAndRename('publisher/'),height_field=None, width_field=None, max_length=None, blank=True, null=True)


    def __str__(self):
        return self.name

class Author(models.Model):
    id = models.UUIDField(primary_key = True , default = uuid.uuid4)
    first_name = models.CharField(max_length=50)
    last_name= models.CharField(max_length=50)
    image =  models.ImageField(upload_to=PathAndRename('author/'),height_field=None, width_field=None, max_length=None, blank=True, null=True)
    created_at = models.DateField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    

    @property
    def full_name(self):
        return self.first_name+" " + self.last_name
    def __str__(self):
        return self.full_name
class Book(models.Model):
    class CategoryChoices(models.TextChoices):
        FICTION = 'Fiction', 
        NON_FICTION = 'Non-fiction', 
        SCIENCE = 'Science',
        HISTORY = 'History', 
        BIOGRAPHY = 'Biography', 
        FANTASY = 'Fantasy', 
        MYSTERY = 'Mystery',
        ROMANCE = 'Romance', 
        HORROR = 'Horror', 
        SELF_HELP = 'Self-help', 
        PHILOSOPHY = 'Philosophy', 
        TECHNOLOGY = 'Technology', 
        CHILDREN = 'Children', 
        EDUCATION = 'Education',
        ART = 'Art', 
        RELIGION = 'Religion', 
        TRAVEL = 'Travel', 
        COMICS = 'Comics', 
    class BookLanguageChoices(models.TextChoices):
        ENGLISH = 'EN', 'English'
        FRENCH = 'FR', 'French'
        SPANISH = 'ES', 'Spanish'
        GERMAN = 'DE', 'German'
        ITALIAN = 'IT', 'Italian'
        CHINESE = 'ZH', 'Chinese'
        JAPANESE = 'JA', 'Japanese'
        KOREAN = 'KO', 'Korean'
        ARABIC = 'AR', 'Arabic'
        PERSIAN = 'FA', 'Persian'
        RUSSIAN = 'RU', 'Russian'
        PORTUGUESE = 'PT', 'Portuguese'
        HINDI = 'HI', 'Hindi'
        TURKISH = 'TR', 'Turkish'
        URDU = 'UR', 'Urdu'

    id = models.UUIDField(primary_key = True , default = uuid.uuid4)
    title = models.CharField(max_length=50)
    category = models.CharField(max_length=15 , choices=CategoryChoices, blank=False, null=False)
    language = models.CharField(max_length=15 , choices=BookLanguageChoices, blank=False, null=False)
    edition = models.PositiveIntegerField()
    pages =  models.PositiveIntegerField()
    price = models.DecimalField(max_digits=10, decimal_places=2,null=False, blank=False)
    image =  models.ImageField(upload_to=PathAndRename('book/'), height_field=None, width_field=None, max_length=None, blank=True, null=True)
    stock = models.PositiveIntegerField()
    summary = models.TextField()
    created_at = models.DateField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    author= models.ForeignKey(Author , on_delete=models.CASCADE, related_name="author_books")
    publisher= models.ForeignKey(Publisher , on_delete=models.CASCADE, related_name="publisher_books")

    @property
    def is_available(self):
        return self.stock>0
    

    
    def __str__(self):
        return self.title
class Transaction(models.Model):
    class StatusChoices(models.TextChoices):
        PAID = 'Paid', 
        DELIVERED = 'Delivered', 
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    transaction_date = models.DateField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    status = models.CharField(max_length=10,choices=StatusChoices,default=StatusChoices.PAID)
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    
    books = models.ManyToManyField(Book, through = "TransactionItem", related_name = 'transactions')

    def __str__(self):
        return f"user {self.user.username}'s order"

class TransactionItem(models.Model):

    transaction = models.ForeignKey(Transaction, on_delete=models.CASCADE, related_name='items')
    book = models.ForeignKey(Book, on_delete=models.CASCADE)
    quantity = models.PositiveIntegerField(default=1)

    @property
    def item_subtotal(self):
        return self.book.price * self.quantity if self.book and self.book.price else 0
    def save(self, *args, **kwargs):
        if self.book.stock >= self.quantity:
            self.book.stock -= self.quantity
            self.book.save()
        else:
            raise ValueError("Not enough stock available.")
        super().save(*args, **kwargs)


    def __str__(self):
        return f"{self.quantity}x {self.book.title} in transaction {self.transaction.id}"
