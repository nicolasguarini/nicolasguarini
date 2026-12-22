import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';

/** `language` e' opzionale: i fence senza linguaggio finiscono come `text`. I colori sono in globals.css. */
export const CodeBlock = ({ value: { code, language } }: { value: { code?: string; language?: string } }) =>
	code ? (
		// codeTagProps vuoto: altrimenti la libreria mette comunque colore e ombra inline sul <code>
		<SyntaxHighlighter language={language ?? 'text'} useInlineStyles={false} codeTagProps={{}}>
			{code}
		</SyntaxHighlighter>
	) : null;
