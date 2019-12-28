from calendar import LocaleHTMLCalendar
from django.utils.safestring import mark_safe
from django.urls import reverse
import calendar
import datetime


class Calendrier():

    def changeMois_view(request, context=None):
        date_url = request.GET.get('date', None)
        context = context or {}

        if not date_url:
            date = datetime.date.today()
        else:
            try:
                split_date = date_url.split('-')
                date = datetime.date(year=int(split_date[0]), month=int(split_date[1]), day=1)
            except:
                date = datetime.date.today()

        mois_precedent = datetime.date(year=date.year, month=date.month, day=1)  # find first day of current month
        mois_precedent = mois_precedent - datetime.timedelta(days=1)  # backs up a single day
        mois_precedent = datetime.date(year=mois_precedent.year, month=mois_precedent.month,
                                        day=1)  # find first day of previous month

        dernier_jour = calendar.monthrange(date.year, date.month)
        mois_suivant = datetime.date(year=date.year, month=date.month, day=dernier_jour[1])  # find last day of current month
        mois_suivant = mois_suivant + datetime.timedelta(days=1)  # forward a single day
        mois_suivant = datetime.date(year=mois_suivant.year, month=mois_suivant.month,
                                    day=1)  # find first day of next month

        context['mois_précédent'] = reverse('calendrier') + '?date=' + str(
            mois_precedent)
        context['mois_suivant'] = reverse('calendrier') + '?date=' + str(mois_suivant)

        cal = LocaleHTMLCalendar()
        html_calendar = cal.formatmonth(date.year, date.month, withyear=True)
        html_calendar = html_calendar.replace('<td ', '<td  width="150" height="150"')
        context['calendrier'] = mark_safe(html_calendar)
        return context,date