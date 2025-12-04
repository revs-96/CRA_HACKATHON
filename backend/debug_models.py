import models
import inspect

print("Inspecting models.Site...")
print(dir(models.Site))
print(f"File: {models.__file__}")

try:
    s = models.Site(site_name="Test", enrollment_target=50)
    print("Success!")
except TypeError as e:
    print(f"Error: {e}")
