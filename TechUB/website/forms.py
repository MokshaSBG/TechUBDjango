from django import forms
from .models import FeedBacks

class FeedbackForm(forms.ModelForm):
    class Meta:
        model = FeedBacks
        fields = "__all__"