import Image from 'next/image';

type LogoProps = {
	src?: string;
	alt?: string;
	size?: number;
	className?: string;
};

export function Logo({
	src = '/assets/images/logo.svg',
	alt = '',
	size = 40,
	className,
}: LogoProps) {
	return <Image src={src} alt={alt} width={size} height={size} className={className} />;
}
