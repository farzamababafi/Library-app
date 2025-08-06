from django.urls import path
from . import views
from rest_framework.routers import DefaultRouter
urlpatterns = [   
path('register/', views.UserRegisterView.as_view(), name='register'),
               
]
router = DefaultRouter()
router.register('authors',views.AuthorViewSet)
router.register('books',views.BookViewSet)
router.register('publishers',views.PublisherViewSet)
router.register('transactions',views.TransactionViewSet)


urlpatterns += router.urls 