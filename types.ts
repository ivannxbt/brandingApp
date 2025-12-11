export interface Color {
  hex: string;
  name: string;
  usage: string;
}

export interface Typography {
  headerFont: string;
  bodyFont: string;
  reasoning: string;
}

export interface BrandIdentity {
  palette: Color[];
  typography: Typography;
  logoPrompt: string;
  secondaryPrompt: string;
  brandVoice: string;
  generatedLogoUrl?: string;
  generatedSecondaryUrl?: string;
}

export type ImageSize = '1K' | '2K' | '4K';

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}
