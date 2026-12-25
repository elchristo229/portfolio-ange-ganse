'use client';

import React, { useState } from 'react';
import { portfolioData } from '@/content/portfolioData';
import { 
  Mail, 
  Phone, 
  MapPin, 
  MessageSquare, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  ExternalLink,
  Linkedin,
  Copy,
  Check
} from 'lucide-react';

export default function ContactSection() {
  const { profile } = portfolioData;

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    consent: false
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      setStatus('error');
      setErrorMessage('Veuillez renseigner tous les champs obligatoires.');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    const subject = encodeURIComponent(formState.subject || 'Contact depuis le portfolio');
    const body = encodeURIComponent(
      `Nom / Entreprise : ${formState.name}\nEmail : ${formState.email}\n\n${formState.message}`
    );

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus('success');
    setFormState({
      name: '',
      email: '',
      subject: '',
      message: '',
      consent: false
    });
  };

  return (
    <section id="contact" className="py-20 md:py-28 relative bg-navy-900/60 border-b border-navy-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start gap-2 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-hydro-500/10 text-cyanAccent-400 border border-cyanAccent-500/20">
            <Mail className="w-3.5 h-3.5" />
            SECTION 12 • PRISE DE CONTACT PROFESSIONNELLE
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
            Échangeons sur vos projets hydrauliques et de génie civil
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-3xl">
            Disponible pour des opportunités en bureau d&apos;études, entreprises de BTP, missions de suivi de travaux d&apos;AEP, 
            ingénierie d&apos;assainissement et modélisation de réseaux au Bénin et à l&apos;international.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Official Contact Coordinates */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            <div className="p-6 rounded-2xl bg-navy-950 border border-navy-800 shadow-xl space-y-6">
              <h3 className="text-lg font-bold text-white">
                Coordonnées Directes
              </h3>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-hydro-600/20 text-cyanAccent-400 border border-hydro-500/30 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block">
                    Adresse Email
                  </span>
                  <a 
                    href={`mailto:${profile.email}`} 
                    className="text-sm font-mono text-cyanAccent-300 hover:underline break-all block"
                  >
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="mt-1 text-[11px] font-mono text-slate-400 hover:text-white inline-flex items-center gap-1"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        <span className="text-emerald-400">Email copié !</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copier l&apos;adresse</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Telephones */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-hydro-600/20 text-cyanAccent-400 border border-hydro-500/30 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block">
                    Téléphones Directs
                  </span>
                  <div className="space-y-0.5">
                    {profile.phones.map((phone, idx) => (
                      <a 
                        key={idx}
                        href={`tel:${phone.replace(/\s+/g, '')}`} 
                        className="text-sm font-mono text-white hover:text-cyanAccent-400 block"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* WhatsApp Direct */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block">
                    Messagerie Instantanée
                  </span>
                  <a 
                    href={profile.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-emerald-400 hover:underline inline-flex items-center gap-1.5"
                  >
                    <span>Discuter directement sur WhatsApp</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* LinkedIn */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center justify-center shrink-0">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block">
                    Réseau Professionnel
                  </span>
                  <a 
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-slate-200 hover:text-cyanAccent-400 hover:underline inline-flex items-center gap-1.5"
                  >
                    <span>Profil LinkedIn d&apos;Ange Précieux GANSE</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-navy-800 text-slate-300 border border-navy-700 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block">
                    Localisation & Boîte Postale
                  </span>
                  <p className="text-sm text-slate-200 font-mono">
                    {profile.location}
                  </p>
                  <p className="text-xs text-slate-400 font-mono">
                    {profile.postalBox}
                  </p>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Functional Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-navy-950 border border-navy-800 shadow-xl">
              
              <h3 className="text-lg font-bold text-white mb-2">
                Envoyer un message professionnel
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mb-6">
                Remplissez ce formulaire pour adresser une proposition de mission, un entretien ou une demande de renseignements techniques.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-xs font-mono text-slate-300 mb-1.5">
                      Nom complet ou Entreprise *
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Ex: Bureau d'études BTP / Recruteur"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-navy-900 border border-navy-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-hydro-400 transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-mono text-slate-300 mb-1.5">
                      Adresse email de contact *
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="votre.email@domaine.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-navy-900 border border-navy-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-hydro-400 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-xs font-mono text-slate-300 mb-1.5">
                    Objet de la sollicitation *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    required
                    value={formState.subject}
                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    placeholder="Ex: Opportunité d'emploi / Mission d'études AEP"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-navy-900 border border-navy-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-hydro-400 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-mono text-slate-300 mb-1.5">
                    Message détaillé *
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Précisez le contexte du projet, le poste proposé ou les détails techniques..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-navy-900 border border-navy-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-hydro-400 transition-colors resize-none"
                  />
                </div>

                <div className="flex items-start gap-2.5 pt-1">
                  <input
                    type="checkbox"
                    id="consent"
                    required
                    checked={formState.consent}
                    onChange={(e) => setFormState({ ...formState, consent: e.target.checked })}
                    className="mt-1 w-4 h-4 rounded bg-navy-900 border-navy-700 text-hydro-600 focus:ring-hydro-400"
                  />
                  <label htmlFor="consent" className="text-xs text-slate-400 leading-snug">
                    J&apos;autorise l&apos;enregistrement de ces coordonnées exclusivement dans le cadre de cet échange professionnel.
                  </label>
                </div>

                {status === 'success' && (
                  <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs sm:text-sm flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                    <div>
                      <span className="font-semibold block">Message enregistré avec succès !</span>
                      <span>Ange Précieux GANSE reviendra vers vous dans les plus brefs délais. Vous pouvez également le joindre directement sur WhatsApp.</span>
                    </div>
                  </div>
                )}

                {status === 'error' && (
                  <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs sm:text-sm flex items-start gap-2.5">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <div>
                      <span className="font-semibold block">Information :</span>
                      <span>{errorMessage}</span>
                      <div className="mt-2 flex gap-3">
                        <a 
                          href={`mailto:${profile.email}?subject=${encodeURIComponent(formState.subject || 'Contact Portfolio')}&body=${encodeURIComponent(formState.message || '')}`}
                          className="underline font-semibold"
                        >
                          Ouvrir mon client mail
                        </a>
                        <a 
                          href={profile.whatsappLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline font-semibold text-emerald-400"
                        >
                          Envoyer via WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full py-3.5 px-6 rounded-xl bg-hydro-600 hover:bg-hydro-500 disabled:opacity-60 text-white font-medium text-sm transition-all shadow-lg shadow-hydro-900/40 hover:shadow-hydro-500/20 flex items-center justify-center gap-2"
                >
                  {status === 'submitting' ? (
                    <span>Transmission en cours...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Transmettre mon message</span>
                    </>
                  )}
                </button>

              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
