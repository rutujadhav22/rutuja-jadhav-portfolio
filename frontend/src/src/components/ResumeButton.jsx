import { Download } from 'lucide-react';
import { useState } from 'react';
import resumePdf from '../assets/resume/Rutuja_Jadhav_Resume.pdf';
import { useToast } from '../hooks/useToast';

export default function ResumeButton({ className = '', children = 'Download Resume' }) {
  const [downloading, setDownloading] = useState(false);
  const toast = useToast();

  const handleDownload = async (event) => {
    event.preventDefault();

    if (downloading) return;

    setDownloading(true);
    try {
      const response = await fetch(resumePdf, { method: 'HEAD' });
      if (!response.ok) {
        throw new Error('Resume not available');
      }

      const link = document.createElement('a');
      link.href = resumePdf;
      link.download = 'Rutuja_Jadhav_Resume.pdf';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      toast.push({
        title: 'Resume unavailable',
        message: 'The resume file could not be found. Please try again later.'
      });
    } finally {
      setDownloading(false);
    }
  };

  return (
    <a
      href={resumePdf}
      download="Rutuja_Jadhav_Resume.pdf"
      onClick={handleDownload}
      className={`inline-flex items-center gap-2 ${className}`.trim()}
    >
      <Download size={16} /> {downloading ? 'Preparing...' : children}
    </a>
  );
}
