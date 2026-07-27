import { Linking, StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/colors';

type MarkdownContentProps = {
  content: string;
};

type Block =
  | { type: 'code'; value: string }
  | { type: 'heading'; level: number; value: string }
  | { type: 'list'; ordered: boolean; values: string[] }
  | { type: 'quote'; value: string }
  | { type: 'rule' }
  | { type: 'paragraph'; value: string };

function parseBlocks(content: string): Block[] {
  const lines = content.replace(/\r/g, '').split('\n');
  const blocks: Block[] = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index].trim();
    if (!line) {
      index += 1;
      continue;
    }

    if (line.startsWith('```')) {
      const codeLines: string[] = [];
      index += 1;
      while (index < lines.length && !lines[index].trim().startsWith('```')) {
        codeLines.push(lines[index]);
        index += 1;
      }
      blocks.push({ type: 'code', value: codeLines.join('\n') });
      index += 1;
      continue;
    }

    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    if (heading) {
      blocks.push({ type: 'heading', level: heading[1].length, value: heading[2] });
      index += 1;
      continue;
    }

    if (/^([-*_])\1\1+$/.test(line)) {
      blocks.push({ type: 'rule' });
      index += 1;
      continue;
    }

    if (line.startsWith('>')) {
      const quoteLines: string[] = [];
      while (index < lines.length && lines[index].trim().startsWith('>')) {
        quoteLines.push(lines[index].trim().replace(/^>\s?/, ''));
        index += 1;
      }
      blocks.push({ type: 'quote', value: quoteLines.join(' ') });
      continue;
    }

    const unordered = line.match(/^[-*+]\s+(.+)$/);
    const ordered = line.match(/^\d+[.)]\s+(.+)$/);
    if (unordered || ordered) {
      const isOrdered = Boolean(ordered);
      const values: string[] = [];
      while (index < lines.length) {
        const item = lines[index].trim().match(isOrdered ? /^\d+[.)]\s+(.+)$/ : /^[-*+]\s+(.+)$/);
        if (!item) break;
        values.push(item[1]);
        index += 1;
      }
      blocks.push({ ordered: isOrdered, type: 'list', values });
      continue;
    }

    const paragraphLines: string[] = [line];
    index += 1;
    while (index < lines.length && lines[index].trim()) {
      paragraphLines.push(lines[index].trim());
      index += 1;
    }
    blocks.push({ type: 'paragraph', value: paragraphLines.join(' ') });
  }

  return blocks;
}

function InlineMarkdown({ value }: { value: string }) {
  const tokens = value.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g);

  return (
    <>
      {tokens.map((token, index) => {
        const key = `${index}-${token.slice(0, 12)}`;
        if (token.startsWith('**') && token.endsWith('**')) {
          return <Text key={key} style={styles.strong}>{token.slice(2, -2)}</Text>;
        }
        if (token.startsWith('*') && token.endsWith('*')) {
          return <Text key={key} style={styles.emphasis}>{token.slice(1, -1)}</Text>;
        }
        if (token.startsWith('`') && token.endsWith('`')) {
          return <Text key={key} style={styles.inlineCode}>{token.slice(1, -1)}</Text>;
        }
        const link = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          return <Text key={key} onPress={() => Linking.openURL(link[2])} style={styles.link}>{link[1]}</Text>;
        }
        return <Text key={key}>{token}</Text>;
      })}
    </>
  );
}

export function MarkdownContent({ content }: MarkdownContentProps) {
  return (
    <View>
      {parseBlocks(content).map((block, index) => {
        const key = `${block.type}-${index}`;
        if (block.type === 'heading') {
          return <Text key={key} style={[styles.heading, block.level === 1 ? styles.headingOne : block.level === 2 ? styles.headingTwo : styles.headingThree]}><InlineMarkdown value={block.value} /></Text>;
        }
        if (block.type === 'code') {
          return <Text key={key} selectable style={styles.codeBlock}>{block.value}</Text>;
        }
        if (block.type === 'quote') {
          return <Text key={key} style={styles.quote}><InlineMarkdown value={block.value} /></Text>;
        }
        if (block.type === 'rule') {
          return <View key={key} style={styles.rule} />;
        }
        if (block.type === 'list') {
          return (
            <View key={key} style={styles.list}>
              {block.values.map((value, itemIndex) => (
                <View key={`${key}-${itemIndex}`} style={styles.listItem}>
                  <Text style={styles.marker}>{block.ordered ? `${itemIndex + 1}.` : '•'}</Text>
                  <Text style={styles.paragraph}><InlineMarkdown value={value} /></Text>
                </View>
              ))}
            </View>
          );
        }
        return <Text key={key} style={styles.paragraph}><InlineMarkdown value={block.value} /></Text>;
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  paragraph: { color: Colors.app.heading, flex: 1, fontSize: 17, lineHeight: 28, marginBottom: 20 },
  heading: { color: Colors.app.heading, fontWeight: '800' },
  headingOne: { fontSize: 28, lineHeight: 35, marginBottom: 14, marginTop: 8 },
  headingTwo: { fontSize: 24, lineHeight: 31, marginBottom: 12, marginTop: 24 },
  headingThree: { fontSize: 20, lineHeight: 27, marginBottom: 10, marginTop: 20 },
  strong: { color: Colors.app.heading, fontWeight: '800' },
  emphasis: { fontStyle: 'italic' },
  link: { color: Colors.app.primary, textDecorationLine: 'underline' },
  inlineCode: { backgroundColor: Colors.app.surface, color: Colors.app.primary, fontFamily: 'monospace' },
  codeBlock: { backgroundColor: Colors.app.surface, color: Colors.app.heading, fontFamily: 'monospace', lineHeight: 22, marginBottom: 20, padding: 16 },
  quote: { borderLeftColor: Colors.app.primary, borderLeftWidth: 3, color: Colors.app.body, fontSize: 17, fontStyle: 'italic', lineHeight: 28, marginBottom: 20, paddingHorizontal: 16, paddingVertical: 8 },
  rule: { backgroundColor: Colors.app.surface, height: 1, marginBottom: 20 },
  list: { marginBottom: 12 },
  listItem: { flexDirection: 'row', gap: 10 },
  marker: { color: Colors.app.primary, fontSize: 17, lineHeight: 28, width: 18 },
});
