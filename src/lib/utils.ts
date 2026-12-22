export const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    
    const options: Intl.DateTimeFormatOptions = {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    };
    
    return date.toLocaleDateString('en-GB', options);
}

export const calculateReadingTime = (contentLength: number): number => {
    const wordsPerMinute = 200;
    const averageWordLength = 5;
    
    const totalWords = contentLength / averageWordLength;
    const readingTime = Math.ceil(totalWords / wordsPerMinute);
    
    return readingTime;
}

/** Per la classe `text-fit`: i domini non si possono spezzare, quindi il corpo dipende dalla parola piu' lunga. */
export const fitStyle = (text: string) =>
    ({ '--chars': Math.max(...text.split(/[\s-]/).map((word) => word.length)) }) as React.CSSProperties;
