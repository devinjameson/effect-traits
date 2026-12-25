import type { CreateRule } from "@oxlint/plugins"

const bindings = new Set(["Variable", "Parameter", "CatchClause"])

const rule: CreateRule = {
  meta: {
    type: "suggestion",
    docs: {
      description: "Spell out single-letter variables and parameters (spell-out-application-names).",
      url: "https://github.com/devinjameson/effect-traits/blob/main/oxlint/effect/spell-out-application-names.md"
    }
  },
  create: (context) => ({
    Program: () => {
      for (const scope of context.sourceCode.scopeManager.scopes) {
        for (const variable of scope.variables) {
          if (!/^[a-z]$/i.test(variable.name)) continue
          for (const definition of variable.defs) {
            if (!bindings.has(definition.type)) continue
            if (definition.type === "Parameter" && variable.name === "h") continue
            context.report({
              node: definition.name,
              message: `Spell out what \`${variable.name}\` represents (spell-out-application-names).`
            })
          }
        }
      }
    }
  })
}

export default rule
