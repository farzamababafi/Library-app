from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from api.models import Publisher, Author, Book, Transaction, TransactionItem
import datetime
from decimal import Decimal
from django.conf import settings
from django.core.files.base import ContentFile
from io import BytesIO
from PIL import Image, ImageDraw, ImageFont
import random


def make_image_bytes(text: str, size=(400, 300), color=None):
    color = color or (random.randint(0, 255), random.randint(0, 255), random.randint(0, 255))
    img = Image.new('RGB', size, color=color)
    draw = ImageDraw.Draw(img)
    try:
        font = ImageFont.load_default()
    except Exception:
        font = None
    text = text[:20]
    try:
        bbox = draw.textbbox((0, 0), text, font=font)
        text_w = bbox[2] - bbox[0]
        text_h = bbox[3] - bbox[1]
    except Exception:
        try:
            text_w, text_h = font.getsize(text)
        except Exception:
            text_w, text_h = (0, 0)
    draw.text(((size[0]-text_w)/2, (size[1]-text_h)/2), text, fill=(255, 255, 255), font=font)
    bio = BytesIO()
    img.save(bio, format='PNG')
    return bio.getvalue()


class Command(BaseCommand):
    help = 'Seed database with admin user and dummy data (supports many entries)'

    def add_arguments(self, parser):
        parser.add_argument('--publishers', type=int, default=5)
        parser.add_argument('--authors-per-publisher', type=int, default=4)
        parser.add_argument('--books-per-author', type=int, default=5)

    def handle(self, *args, **options):
        admin_username = 'admin'
        admin_password = 'adminpass'
        admin_email = 'admin@example.com'

        if not User.objects.filter(username=admin_username).exists():
            User.objects.create_superuser(admin_username, admin_email, admin_password)
            self.stdout.write(self.style.SUCCESS(f'Created superuser {admin_username}'))
        else:
            self.stdout.write(f'Superuser {admin_username} already exists')

        admin = User.objects.get(username=admin_username)

        publishers_n = options.get('publishers') or 5
        authors_per_publisher = options.get('authors_per_publisher') or options.get('authors-per-publisher') or 4
        books_per_author = options.get('books_per_author') or options.get('books-per-author') or 5

        created_counts = {'publishers': 0, 'authors': 0, 'books': 0, 'transactions': 0}

        for pidx in range(publishers_n):
            pub_name = f'Publisher {pidx+1}'
            pub_defaults = {
                'address': f'{100 + pidx} Main St',
                'website': f'http://publisher{pidx+1}.example.com',
                'email': f'info{pidx+1}@publisher.example.com',
                'phone': f'+10000000{pidx+1}',
                'founded_year': datetime.date(1990 + pidx, 1, 1),
            }
            publisher, created = Publisher.objects.get_or_create(name=pub_name, defaults=pub_defaults)
            if created:
                created_counts['publishers'] += 1
            # create image
            img_bytes = make_image_bytes(pub_name)
            if not publisher.image:
                publisher.image.save(f'{pub_name}.png', ContentFile(img_bytes), save=True)

            for aidx in range(authors_per_publisher):
                first = f'Author{pidx+1}_{aidx+1}'
                last = 'Smith'
                author, a_created = Author.objects.get_or_create(first_name=first, last_name=last)
                if a_created:
                    created_counts['authors'] += 1
                # author image
                img_bytes = make_image_bytes(first)
                if not author.image:
                    author.image.save(f'{first}.png', ContentFile(img_bytes), save=True)

                for bidx in range(books_per_author):
                    title = f'Book {pidx+1}-{aidx+1}-{bidx+1}'
                    book_defaults = {
                        'category': 'Fiction',
                        'language': 'EN',
                        'edition': 1,
                        'pages': 100 + bidx,
                        'price': Decimal(str(round(random.uniform(5, 50), 2))),
                        'stock': random.randint(1, 50),
                        'summary': f'Summary for {title}',
                        'author': author,
                        'publisher': publisher,
                    }
                    book, book_created = Book.objects.get_or_create(title=title, defaults=book_defaults)
                    if book_created:
                        created_counts['books'] += 1
                    # book image
                    img_bytes = make_image_bytes(title)
                    if not book.image:
                        book.image.save(f'{title}.png', ContentFile(img_bytes), save=True)

        # Create a few transactions for admin
        for i in range(3):
            txn = Transaction.objects.create(user=admin)
            # attach up to 3 random books
            sample_books = list(Book.objects.order_by('?')[:3])
            for b in sample_books:
                TransactionItem.objects.create(transaction=txn, book=b, quantity=random.randint(1, 3))
            created_counts['transactions'] += 1

        self.stdout.write(self.style.SUCCESS(f"Created counts: {created_counts}"))
