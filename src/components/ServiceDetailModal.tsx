import React from 'react';
import { Service } from '../types';
import { X, CheckCircle2, Clock, DollarSign, Calendar } from 'lucide-react';

interface ServiceDetailModalProps {
  service: Service;
  onClose: () => void;
  onBookConsultation: (serviceId: string) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose,
  onBookConsultation,
}) => {
  return (
    <div className="fixed inset-0 bg-[#201b16]/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#F8F3EA] max-w-2xl w-full rounded-3xl p-8 sm:p-10 border border-[#dfd9d1] relative max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full hover:bg-[#e3dcd4] transition-colors"
        >
          <X className="w-6 h-6 text-[#201b16]" />
        </button>

        <div className="overflow-hidden rounded-2xl mb-6">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-64 object-cover"
          />
        </div>

        <h3 className="font-serif text-3xl font-bold text-[#201b16] mb-2">
          {service.title}
        </h3>
        <p className="text-sm text-[#504539] mb-6 leading-relaxed">
          {service.description}
        </p>

        {/* Investment & Timeline Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-[#f0e9df] p-4 rounded-2xl flex items-center gap-3">
            <DollarSign className="w-5 h-5 text-[#5e6540]" />
            <div>
              <p className="text-[10px] uppercase font-bold text-[#504539] tracking-wider">Investment Range</p>
              <p className="text-xs font-semibold text-[#201b16]">{service.investmentRange}</p>
            </div>
          </div>

          <div className="bg-[#f0e9df] p-4 rounded-2xl flex items-center gap-3">
            <Clock className="w-5 h-5 text-[#5e6540]" />
            <div>
              <p className="text-[10px] uppercase font-bold text-[#504539] tracking-wider">Turnaround Time</p>
              <p className="text-xs font-semibold text-[#201b16]">{service.turnaroundTime}</p>
            </div>
          </div>
        </div>

        {/* What's Included */}
        <div className="mb-8">
          <h4 className="font-serif font-bold text-lg text-[#201b16] mb-3">Service Scope & Process</h4>
          <ul className="space-y-2.5">
            {service.detailedScope.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs text-[#201b16] leading-relaxed">
                <CheckCircle2 className="w-4 h-4 text-[#5e6540] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Deliverables */}
        <div className="mb-8 bg-[#f0e9df] p-5 rounded-2xl">
          <h4 className="font-serif font-bold text-sm text-[#201b16] mb-3 uppercase tracking-wider">Deliverables You Receive</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#201b16]">
            {service.deliverables.map((deliv, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#5e6540]"></span>
                <span>{deliv}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <button
          onClick={() => {
            onClose();
            onBookConsultation(service.id);
          }}
          className="w-full bg-[#5e6540] text-[#F8F3EA] py-4 rounded-full text-xs font-semibold tracking-widest uppercase hover:bg-[#464d2a] transition-colors flex items-center justify-center gap-2"
        >
          <Calendar className="w-4 h-4" />
          <span>Inquire About {service.title}</span>
        </button>
      </div>
    </div>
  );
};
