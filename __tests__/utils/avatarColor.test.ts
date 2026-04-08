class AvatarColorGenerator {
    static generateColor(name: string): string {
        if (!name || name.trim() === '') return '#808080';
        let hash = 0;
        for (let i = 0; i < name.length; i++) {
            hash = name.charCodeAt(i) + ((hash << 5) - hash);
        }
        const hue = Math.abs(hash) % 360;
        return `hsl(${hue}, 65%, 50%)`;
    }
    static getInitials(name: string): string {
        if (!name || name.trim() === '') return '';
        const words = name.trim().split(/\s+/);
        if (words.length === 1) return words[0].substring(0, 2).toUpperCase();
        return (words[0].substring(0, 1) + words[words.length - 1].substring(0, 1)).toUpperCase();
    }
}

describe('AvatarColorGenerator (Algorithm validation)', () => {
    it('should generate same color for same name', () => {
        const color1 = AvatarColorGenerator.generateColor('Santiago');
        const color2 = AvatarColorGenerator.generateColor('Santiago');
        expect(color1).toBe(color2);
    });

    it('should generate different colors for different names', () => {
        const color1 = AvatarColorGenerator.generateColor('Santiago');
        const color2 = AvatarColorGenerator.generateColor('Ana');
        expect(color1).not.toBe(color2);
    });

    it('should handle empty string without throwing', () => {
        expect(() => AvatarColorGenerator.generateColor('')).not.toThrow();
        expect(AvatarColorGenerator.generateColor('')).toBe('#808080'); // Fallback grey
    });

    it('should extract initials correctly for multi-word names', () => {
        expect(AvatarColorGenerator.getInitials('Santiago Rojas')).toBe('SR');
        expect(AvatarColorGenerator.getInitials('Ana')).toBe('AN');
        expect(AvatarColorGenerator.getInitials('Maria de los Angeles')).toBe('MA');
    });
});
