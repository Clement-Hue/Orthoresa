import json
from dataclasses import fields, asdict
from typing import Any


class Event:
    pass

class EventEncoder(json.JSONEncoder):
    def default(self, o: Any) -> Any:
        if isinstance(o, Event):
            return asdict(o)
        return super().encode(o)




def dumps(obj):
    return json.dumps(obj, cls=EventEncoder)

# Decoder function
def loads(obj):
    obj = json.loads(obj)
    obj[0][0] = type('',(object,),obj[0][0])()
    return obj