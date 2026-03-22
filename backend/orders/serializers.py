from rest_framework import serializers
from .models import Order
from books.models import Book

class OrderSerializer(serializers.ModelSerializer):
    book_title = serializers.CharField(source='book.title', read_only=True)
    
    class Meta:
        model = Order
        fields = ('id', 'user', 'book', 'book_title', 'quantity', 'total_price', 'status', 'created_at')
        read_only_fields = ('user', 'total_price', 'status')

    def validate(self, data):
        book = data['book']
        quantity = data.get('quantity', 1)
        if book.stock < quantity:
            raise serializers.ValidationError({"quantity": f"Only {book.stock} items left in stock."})
        return data

    def create(self, validated_data):
        book = validated_data['book']
        quantity = validated_data.get('quantity', 1)
        
        # Reduce stock
        book.stock -= quantity
        book.save()
        
        # Create order
        validated_data['user'] = self.context['request'].user
        return super().create(validated_data)
