import App.models
from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ("App", "0001_initial"),
    ]

    operations = [
        migrations.AlterField(
            model_name="movie",
            name="trailer",
            field=models.FileField(blank=True, max_length=500, null=True,
                                   storage=App.models.video_storage, upload_to="trailers/"),
        ),
        migrations.AlterField(
            model_name="movie",
            name="video",
            field=models.FileField(blank=True, max_length=500, null=True,
                                   storage=App.models.video_storage, upload_to="videos/"),
        ),
    ]