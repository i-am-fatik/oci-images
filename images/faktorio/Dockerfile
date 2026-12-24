FROM node:24.22.1-alpine3.24@sha256:06d7adf3e0ef61a13f1d28682726366f97a15aa1888c934d3ecec86c33918b53 AS build
ARG FAKTORIO_VERSION=evolu-2026.12.24.1
ARG FAKTORIO_COMMIT=60b0435d5823214ec4a091d8a7e8db28245afa62
RUN apk add --no-cache git
RUN git clone --depth 1 --branch "$FAKTORIO_VERSION" https://github.com/i-am-fatik/faktorio /src \
 && test "$(git -C /src rev-parse HEAD)" = "$FAKTORIO_COMMIT"
WORKDIR /src
RUN npm install -g pnpm@12.29.0 \
 && pnpm install --frozen-lockfile \
 && VITE_API_URL=https://api.invalid/trpc pnpm --filter faktorio-fe build
COPY nginx.conf allow-inline-scripts.mjs /headers/
RUN node /headers/allow-inline-scripts.mjs faktorio-fe/dist/index.html /headers/nginx.conf

FROM nginxinc/nginx-unprivileged:1.30.6-alpine-slim@sha256:5d8bb9437d74a600ec5dbf90c035451c724dc33eac8d3a71078f6f8612c345f6
LABEL org.opencontainers.image.source=https://github.com/i-am-fatik/oci-images
COPY --from=build /headers/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /src/faktorio-fe/dist /usr/share/nginx/html
COPY --from=build /src/license.md /usr/share/nginx/html/license.md
