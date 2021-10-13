def has_field_error(response, field):
    for err in response.data['errors']:
        if err['field'] == field:
            return True
    return False

def has_code_error(response, code):
    for err in response.data['errors']:
        if err['code'] == code:
            return True
    return False
