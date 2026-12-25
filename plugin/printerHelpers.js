import ALParser from '../parser/ALParser.js';

/**
 * Splits children of a statementList node into statements paired with their terminating semicolons.
 * A missing statement (empty statement) or a missing semicolon (last statement in the list) has the index -1.
 */
export function getStatementListItems(node) {
    const items = [];
    const children = node.children;

    for (let i = 0; i < children.length; i++) {
        const hasStatement = children[i].ruleIndex === ALParser.RULE_statement;
        const statementIdx = hasStatement ? i : -1;
        if (hasStatement && children[i + 1]?.symbol?.type === ALParser.SEMICOLON) {
            i++;
        }
        const separatorIdx = children[i].symbol?.type === ALParser.SEMICOLON ? i : -1;

        items.push({
            statementIdx,
            separatorIdx,
            firstLine: hasStatement ? children[statementIdx].start.line : children[separatorIdx].symbol.line,
            lastLine: separatorIdx > -1 ? children[separatorIdx].symbol.line : children[statementIdx].stop.line
        });
    }

    return items;
}

export function isParagraphStatement(node) {
    if (!node || !node.ruleIndex) {
        return false;
    }

    switch (node.ruleIndex) {
        case ALParser.RULE_statement: {
            if (!node.children || !node.children.length || node.children.length === 0) {
                return false;
            }

            return isParagraphStatement(node.children[0]);
        }
        case ALParser.RULE_caseStatement:
            return true;

        default:
            return false;
    }
}

export function isCompoundStatement(node) {
    if (node.ruleIndex === ALParser.RULE_compoundBlock) {
        return true;
    }

    if (!node.children || node.children.length === 0) {
        return false;
    }

    if (node.ruleIndex === ALParser.RULE_statementList && getStatementListItems(node).length > 1) {
        return false;
    }

    return isCompoundStatement(node.children[0]);
}

export function shouldAddBlankLineAfter(node) {
    if (node.ruleIndex === ALParser.RULE_compoundBlock) {
        return true;
    }

    if (!node.children || node.children.length === 0) {
        return false;
    }

    if (node.children.length === 1) {
        return shouldAddBlankLineAfter(node.children[0]);
    }

    if (
        ![ALParser.RULE_forStatement,
        ALParser.RULE_forEachStatement,
        ALParser.RULE_whileStatement,
        ALParser.RULE_ifStatement,
        ALParser.RULE_ifElseStatement].includes(
            node.ruleIndex)) {
        return false;
    }

    return shouldAddBlankLineAfter(node.children[node.children.length - 1]);
}

export function isIfStatementContext(node) {
    if (node.ruleIndex === ALParser.RULE_ifStatement) {
        return true;
    }
    else if (node.parentCtx === undefined || node.parentCtx === null) {
        return false;
    }
    else {
        return isIfStatementContext(node.parentCtx);
    }
}
