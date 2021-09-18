def has_field_error(resposne, field):
    for err in resposne.data['errors']:
        if err['field'] == field:
            return True
    return False
