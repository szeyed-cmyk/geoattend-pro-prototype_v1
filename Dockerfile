# GeoAttend Pro v1.4.1 - Dockerfile for the PUBLIC DEMO on Render (New > Web Service > Docker, Root Directory empty)
# Developer: Syed Abue Tayeb Al-Zeyed
FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PIP_NO_CACHE_DIR=1 \
    PIP_DISABLE_PIP_VERSION_CHECK=1 \
    APP_ENV=production \
    DEMO_MODE=true \
    LANDING_FIRST=true \
    REMEMBER_ME_DAYS=30 \
    FRAME_ANCESTORS="https://vibe96.com https://*.vibe96.com" \
    FORWARDED_ALLOW_IPS="*"

WORKDIR /app

COPY ["GeoAttend Pro Project/requirements.lock", "./"]
RUN pip install --require-hashes -r requirements.lock

COPY ["GeoAttend Pro Project/", "./"]
RUN useradd --create-home --uid 10001 geoattend \
    && mkdir -p /app/data \
    && chown -R geoattend /app/data

USER geoattend
EXPOSE 8000

HEALTHCHECK --interval=30s --timeout=5s --start-period=40s --retries=3 CMD python -c "import os,urllib.request,sys;p=os.environ.get('PORT','8000');sys.exit(0 if urllib.request.urlopen(f'http://127.0.0.1:{p}/healthz',timeout=4).status==200 else 1)"

# Demo mode only: a secret that is not set gets a random value on each start (never printed). With DEMO_MODE=false the app asks for its own.
CMD ["sh", "-c", "if [ \"$DEMO_MODE\" = true ]; then for k in SECRET_KEY DEMO_PASSWORD ADMIN_PASSWORD; do if [ -z \"$(printenv $k)\" ]; then export $k=$(python -c 'import secrets; print(secrets.token_urlsafe(48))'); fi; done; fi; exec uvicorn main:app --host 0.0.0.0 --port ${PORT:-8000} --proxy-headers --forwarded-allow-ips=\"${FORWARDED_ALLOW_IPS:-*}\" --no-server-header"]
