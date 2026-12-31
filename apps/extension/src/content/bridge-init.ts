import { createBridgeMeta } from '@steamplus/core';

const g = globalThis as any;
if (!g.__SK_UPSTREAM__) {
  g.__SK_UPSTREAM__ = createBridgeMeta();
}
