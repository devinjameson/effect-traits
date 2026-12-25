import type { Plugin } from "@oxlint/plugins"
import dispatchUnionsExhaustively from "./effect/dispatch-unions-exhaustively.ts"
import keepEffectImportNames from "./effect/keep-effect-import-names.ts"
import preferEffectArrayHelpers from "./effect/prefer-effect-array-helpers.ts"
import separateYieldsFromTheReturn from "./effect/separate-yields-from-the-return.ts"
import spellOutApplicationNames from "./effect/spell-out-application-names.ts"
import useNamedCombinators from "./effect/use-named-combinators.ts"

const plugin: Plugin = {
  meta: { name: "effect" },
  rules: {
    "dispatch-unions-exhaustively": dispatchUnionsExhaustively,
    "keep-effect-import-names": keepEffectImportNames,
    "prefer-effect-array-helpers": preferEffectArrayHelpers,
    "separate-yields-from-the-return": separateYieldsFromTheReturn,
    "spell-out-application-names": spellOutApplicationNames,
    "use-named-combinators": useNamedCombinators
  }
}

export default plugin
