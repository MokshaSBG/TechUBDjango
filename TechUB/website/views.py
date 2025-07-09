from django.shortcuts import render
from django.views import View
from django.http import HttpResponse
from .forms import FeedbackForm


# Create your views here.
def home(request):
    return render(request,'home.html')

def store(request):
    return render(request,'products.html')

def feedback(request):
    form = FeedbackForm
    if request.method == 'POST':
        form = FeedbackForm(request.POST)
        if form.is_valid():
            form.save()
            return HttpResponse("SUCCESSFUL")
    return render(request, 'feedback.html', {'feedBackForm': form})