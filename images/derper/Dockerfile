FROM golang:1.27.4-alpine3.24@sha256:70bd7ddea8b6cbe5d6943cde279d6b67feb10cc924fb9100d1d8757c1575b280 AS build
ARG DERPER_VERSION=v1.104.7
ARG DERPER_COMMIT=cbc74fe48ef1b1649f69a4d9a602319427e25102
RUN apk add --no-cache git
RUN git clone --depth 1 --branch "$DERPER_VERSION" https://github.com/tailscale/tailscale /src \
 && test "$(git -C /src rev-parse HEAD)" = "$DERPER_COMMIT"
WORKDIR /src
RUN CGO_ENABLED=0 go build -trimpath -o /derper ./cmd/derper

FROM alpine:3.24.3@sha256:be2656061b536c1883c4034790e21d0a09c5aaaf51968b89368a3c0371ea2c9a
RUN apk add --no-cache ca-certificates
COPY --from=build /derper /usr/bin/derper
USER 65532:65532
ENTRYPOINT ["derper"]
