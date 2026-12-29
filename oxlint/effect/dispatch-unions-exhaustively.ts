import type { CreateRule } from "@oxlint/plugins"
import { memberName, type Node } from "../source.ts"

const isTagComparison = (node: Node): boolean => {
  if (node.type !== "BinaryExpression" || (node.operator !== "===" && node.operator !== "!==")) return false
  const isTag = (left: Node, right: Node) =>
    memberName(left) === "_tag" && right.type === "Literal" && typeof right.value === "string"
  return isTag(node.left, node.right) || isTag(node.right, node.left)
}

const message =
  "Use the union matcher for full dispatch or Match.tag and Match.orElse for a partial match (dispatch-unions-exhaustively)."

const rule: CreateRule = {
  meta: {
    type: "suggestion",
    docs: {
      description: "Dispatch on a case with a matcher, never `switch` (dispatch-unions-exhaustively).",
      url: "https://github.com/devinjameson/effect-traits/blob/main/oxlint/effect/dispatch-unions-exhaustively.md"
    }
  },
  create: (context) => ({
    ConditionalExpression: (node) => {
      if (isTagComparison(node.test)) context.report({ node, message })
    },
    IfStatement: (node) => {
      if (!node.alternate || !isTagComparison(node.test)) return
      if (node.parent.type === "IfStatement" && node.parent.alternate === node && isTagComparison(node.parent.test)) {
        return
      }
      context.report({ node, message })
    },
    SwitchStatement: (node) => {
      context.report({
        node,
        message:
          "Dispatch with the union's own matcher, a handler record or `Match` instead of `switch` (dispatch-unions-exhaustively)."
      })
    }
  })
}

export default rule
