git push -u origin mainfrom rest_framework.decorators import api_view
from rest_framework.response import Response
from django.shortcuts import get_object_or_404

from .models import Product
from .serializers import ProductSerializer


@api_view(['GET'])
def getRoutes(request):
    """Root API routes"""
    routes = [
        '/products/',
        '/products/<id>/',
    ]
    return Response(routes)


@api_view(['GET'])
def getProducts(request):
    """List all products"""
    products = Product.objects.all()
    serializer = ProductSerializer(products, many=True)
    return Response(serializer.data)


@api_view(['GET'])
def getProduct(request, pk):
    """Retrieve a single product"""
    product = get_object_or_404(Product, _id=pk)
    serializer = ProductSerializer(product)
    return Response(serializer.data)

