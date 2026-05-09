import Link from "next/link";
import { FaSpotify, FaSoundcloud, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="w-full py-8 border-t border-white/10 bg-black backdrop-blur-md">
            <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="text-sm text-muted-foreground">
                    &copy; {new Date().getFullYear()} WAVEMODE. All rights reserved.
                </div>

                <div className="flex items-center gap-6">
                    <SocialLink href="#" icon={<FaSpotify />} label="Spotify" />
                    <SocialLink href="#" icon={<FaSoundcloud />} label="SoundCloud" />
                    <SocialLink href="#" icon={<FaInstagram />} label="Instagram" />
                    <SocialLink href="#" icon={<FaTwitter />} label="Twitter" />
                </div>
            </div>
        </footer>
    );
}

function SocialLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
    return (
        <Link
            href={href}
            className="text-muted-foreground hover:text-primary transition-colors text-xl hover:scale-110 transform duration-200"
            aria-label={label}
        >
            {icon}
        </Link>
    );
}
