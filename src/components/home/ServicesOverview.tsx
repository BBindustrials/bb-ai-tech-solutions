import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../utils/supabaseClient';
import type { Service } from '../../types';

export default function ServicesOverview() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      const { data, error } = await supabase
        .from('services')
        .select('*')
        .eq('is_active', true)
        .order('display_order', { ascending: true });

      if (!error && data) {
        setServices(data as Service[]);
      }
      setLoading(false);
    };

    fetchServices();
  }, []);

  const getIconEmoji = (iconName: string | null) => {
    switch (iconName) {
      case 'Brain': return '🧠';
      case 'Globe': return '🌐';
      case 'Camera': return '🎬';
      case 'Users': return '👥';
      case 'GraduationCap': return '🎓';
      default: return '⚡';
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem' }}>
        <p>Loading services...</p>
      </div>
    );
  }

  return (
    <section className="section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
            Professional Services
          </h2>
          <p style={{ fontSize: '1.125rem', color: 'var(--gray-600)', maxWidth: '600px', margin: '0 auto' }}>
            End-to-end AI and digital transformation services for your organization
          </p>
        </div>

        <div className="grid grid-3" style={{ gap: '2rem' }}>
          {services.map((service) => (
            <div key={service.id} className="card" style={{ textAlign: 'center' }}>
              <div style={{
                fontSize: '3rem',
                marginBottom: '1rem',
              }}>
                {getIconEmoji(service.icon_name)}
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', color: 'var(--charcoal)' }}>
                {service.name}
              </h3>
              {service.short_description && (
                <p style={{ color: 'var(--gray-600)', marginBottom: '1rem', lineHeight: 1.6 }}>
                  {service.short_description}
                </p>
              )}
              <Link to={`/services/${service.slug}`}>
                <button className="btn btn-outline" style={{ fontSize: '0.875rem' }}>
                  Learn More →
                </button>
              </Link>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <Link to="/services">
            <button className="btn btn-secondary">
              Explore All Services →
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}