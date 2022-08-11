FROM python:3.10 as base

ENV PYTHONUNBUFFERED=1
ENV POETRY_VERSION=1.1.14 \
	PIP_DISABLE_PIP_VERSION_CHECK=on \
	PIP_NO_CACHE_DIR=off

WORKDIR /code

RUN pip install "poetry==$POETRY_VERSION"
RUN mkdir -p -m 0600 /root/.ssh && ssh-keyscan github.com >> /root/.ssh/known_hosts
COPY id_rsa  /root/.ssh/
COPY fastapi/pyproject.toml fastapi/poetry.lock ./
RUN poetry config virtualenvs.create false 

FROM base as dev

RUN poetry install --no-interaction --no-ansi

FROM base as test

RUN poetry install --no-interaction --no-ansi
ENTRYPOINT ptw

FROM base as coverage

RUN poetry install --no-interaction --no-ansi
ENTRYPOINT pytest --cov=. --cov-report=xml

FROM base as prod

RUN poetry install --no-dev --no-interaction --no-ansi
COPY ./fastapi .

ENTRYPOINT ["bash", "init.sh"]
