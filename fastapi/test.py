import sys
print(sys.argv[1])
async def test():
    return 10

def async_to_sync(func):
    try:
        func.send(None)
    except StopIteration as e:
        return e.value
print(async_to_sync(test()))
