# syntax=docker/dockerfile:1.28

# Please see https://docs.docker.com/engine/reference/builder for information about
# the extended buildx capabilities used in this file.
# Make sure multiarch TARGETPLATFORM is available for interpolation
# See: https://docs.docker.com/build/building/multi-platform/
ARG TARGETPLATFORM=${TARGETPLATFORM}
ARG BUILDPLATFORM=${BUILDPLATFORM}
ARG BASE_REGISTRY="docker.io"

# Node version to use in base image, change with [--build-arg NODE_MAJOR_VERSION="26"]
# renovate: datasource=node-version depName=node
ARG NODE_MAJOR_VERSION="26"
# Debian image to use for base image, change with [--build-arg DEBIAN_VERSION="trixie"]
ARG DEBIAN_VERSION="trixie"
# Node image to use for base image based on combined variables (ex: 20-trixie-slim)
FROM ${BASE_REGISTRY}/node:${NODE_MAJOR_VERSION}-${DEBIAN_VERSION}-slim AS streaming

# Resulting version string is vX.X.X-PIRTCH_VERSION_PRERELEASE+PIRTCH_VERSION_METADATA
# Example: v4.3.0-nightly.2023.11.09+pr-123456
# Overwrite existence of 'alpha.X' in version.rb [--build-arg PIRTCH_VERSION_PRERELEASE="nightly.2023.11.09"]
ARG PIRTCH_VERSION_PRERELEASE=""
# Append build metadata or fork information to version.rb [--build-arg PIRTCH_VERSION_METADATA="pr-123456"]
ARG PIRTCH_VERSION_METADATA=""

# Timezone used by the Docker container and runtime, change with [--build-arg TZ=Europe/Berlin]
ARG TZ="Etc/UTC"
# Linux UID (user id) for the pirtch user, change with [--build-arg UID=1234]
ARG UID="991"
# Linux GID (group id) for the pirtch user, change with [--build-arg GID=1234]
ARG GID="991"

# Apply Pirtch build options based on options above
ENV \
  PIRTCH_VERSION_PRERELEASE="${PIRTCH_VERSION_PRERELEASE}" \
  PIRTCH_VERSION_METADATA="${PIRTCH_VERSION_METADATA}" \
  TZ=${TZ}

# Configure the IP to bind Pirtch to when serving traffic
# Explicitly set PORT to match the exposed port
# Use production settings for Yarn, Node and related nodejs based tools
# Add Ruby and Pirtch installation to the PATH
ENV \
  BIND="0.0.0.0" \
  PORT=4000 \
  NODE_ENV="production" \
  DEBIAN_FRONTEND="noninteractive"

# Set default shell used for running commands
SHELL ["/bin/bash", "-o", "pipefail", "-o", "errexit", "-c"]

ARG TARGETPLATFORM

RUN echo "Target platform is ${TARGETPLATFORM}"

RUN \
  # Remove automatic apt cache Docker cleanup scripts
  rm -f /etc/apt/apt.conf.d/docker-clean; \
  # Sets timezone
  echo "${TZ}" > /etc/localtime; \
  # Creates pirtch user/group and sets home directory
  groupadd -g "${GID}" pirtch; \
  useradd -l -u "${UID}" -g "${GID}" -m -d /opt/pirtch pirtch; \
  # Creates symlink for /pirtch folder
  ln -s /opt/pirtch /pirtch;

# hadolint ignore=DL3008,DL3005
RUN \
  # Mount Apt cache and lib directories from Docker buildx caches
  --mount=type=cache,id=apt-cache-${TARGETPLATFORM},target=/var/cache/apt,sharing=locked \
  --mount=type=cache,id=apt-lib-${TARGETPLATFORM},target=/var/lib/apt,sharing=locked \
  # Upgrade to check for security updates to Debian image
  apt-get update; \
  apt-get dist-upgrade -yq; \
  apt-get install -y --no-install-recommends \
  ca-certificates \
  curl \
  tzdata \
  wget \
  ;

# Set /opt/pirtch as working directory
WORKDIR /opt/pirtch

# Copy Node package configuration files from build system to container
COPY package.json yarn.lock .yarnrc.yml /opt/pirtch/
# Copy Streaming source code from build system to container
COPY ./streaming /opt/pirtch/streaming

RUN \
  # Mount local Corepack and Yarn caches from Docker buildx caches
  --mount=type=cache,id=corepack-cache-${TARGETPLATFORM},target=/usr/local/share/.cache/corepack,sharing=locked \
  --mount=type=cache,id=yarn-cache-${TARGETPLATFORM},target=/usr/local/share/.cache/yarn,sharing=locked \
  # Remove pre-installed Yarn binaries (only present on Node <26)
  rm -f /usr/local/bin/yarn*; \
  # Install Corepack
  npm i -g corepack;

RUN \
  # Mount Corepack and Yarn caches from Docker buildx caches
  --mount=type=cache,id=corepack-cache-${TARGETPLATFORM},target=/usr/local/share/.cache/corepack,sharing=locked \
  --mount=type=cache,id=yarn-cache-${TARGETPLATFORM},target=/usr/local/share/.cache/yarn,sharing=locked \
  # Install Node packages
  yarn workspaces focus --production @pirtch/streaming;

# Set the running user for resulting container
USER pirtch
# Expose default Streaming ports
EXPOSE 4000
# Run streaming when started
CMD [ "node", "./streaming/index.js" ]
