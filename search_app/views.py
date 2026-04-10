from rest_framework.views import APIView
from rest_framework.response import Response

class ProductSearchView(APIView):
    def get(self, request):
        query = request.GET.get('q', '').lower()
        

        products = [
            {"name": "Apple iPhone 15", "category": "Mobile", "price": 79000},
            {"name": "Samsung S24", "category": "Mobile", "price": 75000},
            {"name": "MacBook Air", "category": "Laptop", "price": 95000},
            {"name": "Sony Headphones", "price": 15000, "category": "Audio"},
        ]

        if query:
            filtered_products = [p for p in products if query in p['name'].lower()]
            return Response(filtered_products)
            
        return Response([])