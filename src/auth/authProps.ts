export interface FormProps{
    title: string;
    onSubmit: () => void;
    error?: string;
    ctaText: string;
    ctaLink: string;
    ctaLinkText: string;
    setEmail: (e: React.ChangeEvent<HTMLInputElement>) => void;
    setPassword: (e: React.ChangeEvent<HTMLInputElement>) => void;
    buttonText: string;
    setFirstName?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    setLastName?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    setPhotoUrl?:(e: React.ChangeEvent<HTMLInputElement>) => void;
    isRegister?: boolean
}

export type InputProps = {
  type?: string;
  placeholder: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}