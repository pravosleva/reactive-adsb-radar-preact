#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ENV_FILE="$SCRIPT_DIR/.env"

# Загружаем переменные из .env, если файл существует
if [ -f "$ENV_FILE" ]; then
  set -a
  # shellcheck disable=SC1090
  source "$ENV_FILE"
  set +a
fi

# Берём DOCS_DEPLOY_DIR из окружения / .env (или дефолтный путь)
RAW_TARGET_DIR="${DOCS_DEPLOY_DIR:-$HOME/projects/public-docs/dist/_exp/reactive-engine/reactive-adsb-radar}"

# Разворачиваем тильду (~) в $HOME, если в .env путь записан через ~/...
TARGET_DIR="${RAW_TARGET_DIR/#\~/$HOME}"
SOURCE_DIR="$SCRIPT_DIR/dist"

echo "🔨 Сборка проекта..."
yarn build

if [ ! -d "$SOURCE_DIR" ]; then
  echo "❌ Ошибка: папка сборки $SOURCE_DIR не найдена."
  exit 1
fi

echo "🧹 Очистка целевой директории: $TARGET_DIR"
rm -rf "$TARGET_DIR"
mkdir -p "$(dirname "$TARGET_DIR")"

echo "📦 Копирование $SOURCE_DIR -> $TARGET_DIR"
cp -R "$SOURCE_DIR" "$TARGET_DIR"

echo "✅ Готово! Файлы успешно развёрнуты в $TARGET_DIR"
