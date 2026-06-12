import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, Calendar, FileText, CheckCircle, ShieldCheck, Mail, Phone, Lock, EyeOff } from 'lucide-react';
import { BookingRequest } from '../types';

interface RegistryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  bookings: BookingRequest[];
  onDeleteBooking: (id: string) => void;
  onUpdateStatus: (id: string, status: BookingRequest['status']) => void;
}

export default function RegistryDrawer({
  isOpen,
  onClose,
  bookings,
  onDeleteBooking,
  onUpdateStatus,
}: RegistryDrawerProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop screen grey overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.65 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-studio-black backdrop-blur-sm cursor-pointer"
          />

          {/* Core Sliding Shelf Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-lg z-50 bg-studio-black border-l border-studio-gold/25 p-6 md:p-8 overflow-y-auto scrollbar-none flex flex-col justify-between"
          >
            <div>
              {/* Drawer Header details */}
              <div className="flex items-center justify-between pb-6 border-b border-studio-gold/15 mb-8">
                <div>
                  <span className="font-mono text-[9px] text-studio-gold tracking-[0.3em] uppercase block font-bold mb-1">
                    ★ EXECUTIVE DASHBOARD
                  </span>
                  <h3 className="font-display text-xl tracking-widest text-[#F5F5F5] uppercase">
                    Surya Studio Registry
                  </h3>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 border border-studio-gold/15 hover:border-studio-gold text-studio-gold hover:text-studio-black hover:bg-studio-gold transition-all duration-300 rounded-sm"
                  title="Close Drawer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Secure statement */}
              <div className="bg-studio-gold/5 border border-studio-gold/10 p-4 mb-6 rounded-sm text-[10px] text-zinc-400 font-mono flex items-start gap-2.5">
                <Lock className="w-4 h-4 text-studio-gold shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  SECURE INTERNAL ACCESS ONLY. This lounge register gathers all visitor consultation requests transmitted via the Surya Booking Hub. All coordinate parameters comply with restricted medical security.
                </p>
              </div>

              {/* Consultations List Grid */}
              <div className="space-y-6">
                <div className="flex items-center justify-between text-[10px] font-mono tracking-widest text-zinc-500 uppercase">
                  <span>ACTIVE REQUESTS</span>
                  <span>COUNT: {bookings.length}</span>
                </div>

                {bookings.length === 0 ? (
                  <div className="text-center py-12 border border-dashed border-zinc-800 p-8">
                    <p className="font-serif text-zinc-500 italic text-sm mb-2">No active submissions found.</p>
                    <p className="text-[10px] font-mono text-zinc-600 uppercase">Use the online booking form to register.</p>
                  </div>
                ) : (
                  bookings.map((b) => (
                    <div
                      key={b.id}
                      className="border border-studio-gold/10 bg-[#0c0c0c] p-5 rounded-sm relative group space-y-4 hover:border-studio-gold/30 transition-colors duration-400"
                    >
                      {/* Ticket header */}
                      <div className="flex items-center justify-between border-b border-zinc-900 pb-2.5">
                        <span className="font-mono text-xs text-studio-gold font-bold">
                          {b.id}
                        </span>
                        
                        <div className="flex items-center gap-2">
                          {/* Toggle Status badge */}
                          <select
                            value={b.status}
                            onChange={(e) => onUpdateStatus(b.id, e.target.value as BookingRequest['status'])}
                            className="bg-studio-black border border-studio-gold/20 text-[9px] font-mono text-studio-gold tracking-widest uppercase px-2 py-1 outline-none cursor-pointer focus:border-studio-gold rounded-sm font-semibold"
                          >
                            <option value="Pending Review">Pending</option>
                            <option value="Accepted">Accepted</option>
                            <option value="Completed">Completed</option>
                          </select>

                          {/* Delete registry button */}
                          <button
                            onClick={() => onDeleteBooking(b.id)}
                            className="p-1.5 border border-red-950 hover:bg-red-950 text-red-500 hover:text-white transition-colors duration-300 rounded-sm"
                            title="Purge Spec from registry"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>

                      {/* Info matrix details */}
                      <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-[10px] font-mono text-zinc-400">
                        <div>
                          <span className="text-zinc-600 block text-[9px] uppercase">Canvas</span>
                          <span className="text-studio-white font-medium">{b.name}</span>
                        </div>
                        <div>
                          <span className="text-zinc-600 block text-[9px] uppercase">Target Date</span>
                          <span className="text-studio-white">{b.preferredDate}</span>
                        </div>
                        <div className="col-span-2">
                          <span className="text-zinc-600 block text-[9px] uppercase">Idea Summary</span>
                          <p className="text-zinc-300 font-sans italic leading-relaxed text-xs mt-1">"{b.idea}"</p>
                        </div>
                        <div>
                          <span className="text-zinc-600 block text-[9px] uppercase">Contact Phone</span>
                          <span className="text-zinc-300 select-all">{b.phone}</span>
                        </div>
                        <div>
                          <span className="text-zinc-600 block text-[9px] uppercase">Placement / Budget</span>
                          <span className="text-studio-gold">{b.placement} ({b.budget.split(' ')[0]})</span>
                        </div>
                      </div>

                      {/* Created date footnote */}
                      <div className="text-[8px] font-mono text-zinc-600 text-right pt-2 border-t border-zinc-900">
                        TRANSMITTED: {b.createdAt}
                      </div>

                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Footer buttons */}
            <div className="mt-12 pt-6 border-t border-studio-gold/15 text-center text-zinc-600 font-mono text-[9px] flex items-center justify-between">
              <span>ADMIN REGIS VER // v2.4</span>
              <button
                onClick={onClose}
                className="text-studio-gold hover:text-studio-white transition-colors duration-300 underline underline-offset-4"
              >
                Hide Console
              </button>
            </div>

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
