import type { Route } from "./+types/home";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { ArrowRight, ArrowUpRight, Clock, Layers, Zap, Sparkles, ShieldCheck } from "lucide-react";
import Button from "../../components/ui/Button";
import Upload from "../../components/Upload";
import { useNavigate } from "react-router";
import { useEffect, useRef, useState } from "react";
import { createProject, getProjects } from "../../lib/puter.action";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Roomify — AI-Powered Room Design" },
    { name: "description", content: "Roomify is an AI-first design environment that helps you visualize, render, and ship architectural projects faster than ever." },
  ];
}

export default function Home() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<DesignItem[]>([]);
  const isCreatingProjectRef = useRef(false);

  const handleUploadComplete = async (base64Image: string) => {
    try {
      if (isCreatingProjectRef.current) return false;
      isCreatingProjectRef.current = true;
      const newId = Date.now().toString();
      const name = `Residence ${newId}`;

      const newItem = {
        id: newId, name, sourceImage: base64Image,
        renderedImage: undefined,
        timestamp: Date.now()
      }

      const saved = await createProject({ item: newItem, visibility: 'private' });

      if (!saved) {
        console.error("Failed to create project");
        return false;
      }

      setProjects((prev) => [saved, ...prev]);

      navigate(`/visualizer/${newId}`, {
        state: {
          initialImage: saved.sourceImage,
          initialRendered: saved.renderedImage || null,
          name
        }
      });

      return true;
    } finally {
      isCreatingProjectRef.current = false;
    }
  }

  useEffect(() => {
    const fetchProjects = async () => {
      const items = await getProjects();
      setProjects(items);
    }

    fetchProjects();
  }, []);

  return (
    <div className="home">
      <Navbar />

      <section id="hero" className="hero">
        <div className="announce">
          <div className="dot">
            <div className="pulse"></div>
          </div>

          <p>Introducing Roomify 2.0</p>
        </div>

        <h1>Build beautiful spaces at the speed of thought with Roomify</h1>

        <p className="subtitle">
          Roomify is an AI-first design environment that helps you visualize, render, and ship architectural projects faster than ever.
        </p>

        <div className="actions">
          <a href="#upload" className="cta">
            Start Building <ArrowRight className="icon" />
          </a>

          <Button variant="outline" size="lg" className="demo">
            Watch Demo
          </Button>
        </div>

        <div id="upload" className="upload-shell">
          <div className="grid-overlay" />

          <div className="upload-card">
            <div className="upload-head">
              <div className="upload-icon">
                <Layers className="icon" />
              </div>

              <h3>Upload your floor plan</h3>
              <p>Supports JPG, PNG, formats up to 10MB</p>
            </div>

            <Upload onComplete={handleUploadComplete} />
          </div>
        </div>
      </section>

      <section id="projects" className="projects">
        <div className="section-inner">
          <div className="section-head">
            <div className="copy">
              <h2>Projects</h2>
              <p>Your latest work and shared community projects, all in one place.</p>
            </div>
          </div>

          <div className="projects-grid">
            {projects.map(({ id, name, renderedImage, sourceImage, timestamp }) => (
              <div key={id} className="project-card group" onClick={() => navigate(`/visualizer/${id}`)}>
                <div className="preview">
                  <img src={renderedImage || sourceImage} alt="Project" />

                  <div className="badge">
                    <span>Community</span>
                  </div>
                </div>

                <div className="card-body">
                  <div>
                    <h3>{name}</h3>

                    <div className="meta">
                      <Clock size={12} />
                      <span>{new Date(timestamp).toLocaleDateString()}</span>
                      <span>By JS Mastery</span>
                    </div>
                  </div>
                  <div className="arrow">
                    <ArrowUpRight size={18} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="pricing">
        <div className="section-inner">
          <div className="section-head">
            <div className="copy">
              <h2>Simple, Transparent Pricing</h2>
              <p>Start for free. Upgrade when you need more power.</p>
            </div>
          </div>

          <div className="pricing-grid">
            {/* Free plan */}
            <div className="pricing-card">
              <div className="pricing-badge free">Free</div>
              <div className="pricing-price">
                <span className="amount">$0</span>
                <span className="period">/month</span>
              </div>
              <p className="pricing-desc">Perfect for trying out Roomify and exploring your first design ideas.</p>
              <ul className="pricing-features">
                <li><ShieldCheck size={15} /> 3 renders per month</li>
                <li><ShieldCheck size={15} /> 1 active project</li>
                <li><ShieldCheck size={15} /> Basic export (PNG)</li>
                <li><ShieldCheck size={15} /> Community access</li>
              </ul>
              <a href="#upload" className="pricing-cta pricing-cta--outline">Get Started Free</a>
            </div>

            {/* Pro plan */}
            <div className="pricing-card featured">
              <div className="pricing-badge pro">Pro</div>
              <div className="pricing-glow" />
              <div className="pricing-price">
                <span className="amount">$12</span>
                <span className="period">/month</span>
              </div>
              <p className="pricing-desc">For designers and architects who need more renders and advanced features.</p>
              <ul className="pricing-features">
                <li><Zap size={15} /> Unlimited renders</li>
                <li><Zap size={15} /> Unlimited projects</li>
                <li><Zap size={15} /> HD export (PNG, JPG, PDF)</li>
                <li><Zap size={15} /> Priority AI queue</li>
                <li><Zap size={15} /> Before/After comparisons</li>
              </ul>
              <a href="#upload" className="pricing-cta pricing-cta--primary">Start Pro Trial</a>
            </div>

            {/* Enterprise plan */}
            <div className="pricing-card">
              <div className="pricing-badge enterprise">Enterprise</div>
              <div className="pricing-price">
                <span className="amount">Custom</span>
              </div>
              <p className="pricing-desc">For teams and studios managing large-scale architectural projects.</p>
              <ul className="pricing-features">
                <li><Sparkles size={15} /> Everything in Pro</li>
                <li><Sparkles size={15} /> Team collaboration</li>
                <li><Sparkles size={15} /> Custom AI model fine-tuning</li>
                <li><Sparkles size={15} /> Dedicated support</li>
                <li><Sparkles size={15} /> SLA guarantee</li>
              </ul>
              <a href="#footer" className="pricing-cta pricing-cta--outline">Contact Us</a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}