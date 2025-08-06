import os
from django.db.models.signals import post_delete, pre_save
from django.dispatch import receiver
from .models import Author, Book, Publisher


# 🧹 Helper function to delete image files
def delete_file_if_exists(file_field):
    if file_field and hasattr(file_field, 'path') and os.path.isfile(file_field.path):
        os.remove(file_field.path)


# 🔥 DELETE image after model instance is deleted
@receiver(post_delete, sender=Author)
@receiver(post_delete, sender=Book)
@receiver(post_delete, sender=Publisher)
def delete_image_on_delete(sender, instance, **kwargs):
    delete_file_if_exists(getattr(instance, 'image', None))


# 🔁 DELETE old image when image is updated
@receiver(pre_save, sender=Author)
@receiver(pre_save, sender=Book)
@receiver(pre_save, sender=Publisher)
def delete_image_on_update(sender, instance, **kwargs):
    if not instance.pk:
        return  # Skip if new instance

    try:
        old_instance = sender.objects.get(pk=instance.pk)
    except sender.DoesNotExist:
        return

    old_image = getattr(old_instance, 'image', None)
    new_image = getattr(instance, 'image', None)

    if old_image and old_image != new_image:
        delete_file_if_exists(old_image)
