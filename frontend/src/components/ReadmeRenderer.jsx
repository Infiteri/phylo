function ParseMarkdown(content) {
    const lines = content.split('\n');
    const tokens = [];

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];

        if (line.trim() === '') {
            tokens.push({ type: 'br' })
            continue;
        }

        const trimmedLine = line.trim();

        if (trimmedLine.startsWith('#')) {
            const headingMatch = trimmedLine.match(/^(#{1,6})\s+(.+)$/);
            if (headingMatch) {
                const level = headingMatch[1].length;
                const text = headingMatch[2];

                tokens.push({
                    type: 'heading',
                    level: level,
                    text: text
                });
            }
            continue;
        }

        if (trimmedLine.match(/^[-*+]\s+(.+)$/)) {
            const listMatch = trimmedLine.match(/^[-*+]\s+(.+)$/);
            if (listMatch) {
                tokens.push({
                    type: 'list-item',
                    ordered: false,
                    text: listMatch[1]
                });
            }
            continue;
        }

        if (trimmedLine.match(/^\d+\.\s+(.+)$/)) {
            const listMatch = trimmedLine.match(/^\d+\.\s+(.+)$/);
            if (listMatch) {
                tokens.push({
                    type: 'list-item',
                    ordered: true,
                    text: listMatch[1]
                });
            }
            continue;
        }

        tokens.push({
            type: 'paragraph',
            text: line.trim()
        });
    }

    return GroupListItmes(tokens);
}

function GroupListItmes(tokens) {
    const grouped = [];
    let currentList = null;

    for (let i = 0; i < tokens.length; i++) {
        const token = tokens[i];

        if (token.type === 'list-item') {
            if (!currentList || currentList.ordered !== token.ordered) {
                if (currentList) {
                    grouped.push(currentList);
                }
                currentList = {
                    type: 'list',
                    ordered: token.ordered,
                    items: [token.text]
                };
            } else {
                currentList.items.push(token.text);
            }
        } else {
            if (currentList) {
                grouped.push(currentList);
                currentList = null;
            }
            grouped.push(token);
        }
    }

    if (currentList) {
        grouped.push(currentList);
    }

    return grouped;
}

function CreateElementFromToken(token, key) {
    const headingStyles = [
        'font-bold text-4xl',
        'font-bold text-3xl',
        'font-bold text-2xl',
        'font-bold text-xl'
    ]

    switch (token.type) {
        default:
            return <p key={key}>{token.text}</p>

        case 'heading':
            return <h1 className={`${headingStyles[token.level - 1]}`} key={key}>{token.text}</h1>

        case 'br': return <br key={key} />

        case 'list':
            const ListTag = token.ordered ? 'ol' : 'ul';
            return (
                <ListTag key={key} className="list-inside">
                    {token.items.map((item, itemIndex) => (
                        <li key={itemIndex} className="mb-1">
                            {token.ordered ? `${itemIndex + 1}. ` : '• '}{item}
                        </li>
                    ))}
                </ListTag>
            );
    }

}

export default function ReadmeRenderer({ content, className = "" }) {
    const tokens = ParseMarkdown(content)

    return <div className={className} >
        {tokens.map((t, i) => CreateElementFromToken(t, i))}
    </div>

}