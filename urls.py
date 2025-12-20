from django.urls import path
from . import views

urlpatterns = [
    # Root API route
    path('', views.getRoutes, name='routes'),

    # List of all products
    path('products/', views.getProducts, name='products'),

    # Specific product details
    path('products/<str:pk>/', views.getProduct, name='product'),
]
