from django.contrib import admin
from django.urls import path
from search_app.views import ProductSearchView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/search/', ProductSearchView.as_view(), name='product_search'),
]