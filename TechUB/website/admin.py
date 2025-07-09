from django.contrib import admin
from .models import Phones
from .models import Laptops
from .models import SmartWatches
from .models import VrArHeadSets
from .models import FeedBacks

# Register your models here.
admin.site.register(Phones)
admin.site.register(Laptops)
admin.site.register(SmartWatches)
admin.site.register(VrArHeadSets)
admin.site.register(FeedBacks)