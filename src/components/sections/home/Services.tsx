'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Code2, Smartphone, Cloud, Palette, BarChart3, Shield, ArrowRight } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_SERVICES_CARD_GRID = {
  badge: 'Our Services',
  mainTitle: 'Professional Solutions',
  mainTitleHighlight: 'Tailored for You',
  mainDescription:
    'We deliver comprehensive business solutions designed to streamline operations and drive sustainable growth for modern enterprises.',
  service1Title: 'Digital Strategy',
  service1Description:
    'Strategic planning and digital transformation consulting to align technology with your business objectives.',
  service1Badge: 'Popular',
  service1LearnMore: 'Learn More',
  service1Link: '/',
  service2Title: 'Process Optimization',
  service2Description:
    'Streamline workflows and improve operational efficiency through data-driven process improvements.',
  service2LearnMore: 'Learn More',
  service2Link: '/',
  service3Title: 'Technology Integration',
  service3Description:
    'Seamless integration of modern tools and platforms to enhance productivity and collaboration.',
  service3Badge: 'New',
  service3LearnMore: 'Learn More',
  service3Link: '/',
  service4Title: 'Business Analytics',
  service4Description:
    'Transform raw data into actionable insights that drive informed decision-making and growth.',
  service4LearnMore: 'Learn More',
  service4Link: '/',
  service5Title: 'Project Management',
  service5Description:
    'End-to-end project delivery with proven methodologies and transparent communication.',
  service5LearnMore: 'Learn More',
  service5Link: '/',
  service6Title: 'Quality Assurance',
  service6Description:
    'Comprehensive testing and quality control processes to ensure excellence in every deliverable.',
  service6LearnMore: 'Learn More',
  service6Link: '/',
  bottomQuestion: 'Need a custom solution for your business?',
  primaryCTA: 'Get Started Today',
  primaryCTAHref: '/',
  secondaryCTA: 'View Case Studies',
  secondaryCTAHref: '/',
} as const;

type ServicesCardGridProps = Partial<typeof DEFAULT_SERVICES_CARD_GRID>;

export default function Services(props: ServicesCardGridProps) {
  const config = { ...DEFAULT_SERVICES_CARD_GRID, ...props };
  const navigate = useSmartNavigation();

  const services = [
    {
      id: 'digital-strategy',
      title: config.service1Title,
      description: config.service1Description,
      icon: Code2,
      badge: config.service1Badge,
      features: ['Strategic Planning', 'Digital Roadmap', 'ROI Analysis'],
      learnMore: config.service1LearnMore,
      link: config.service1Link,
    },
    {
      id: 'process-optimization',
      title: config.service2Title,
      description: config.service2Description,
      icon: Smartphone,
      badge: null,
      features: ['Workflow Analysis', 'Automation', 'Efficiency Gains'],
      learnMore: config.service2LearnMore,
      link: config.service2Link,
    },
    {
      id: 'technology-integration',
      title: config.service3Title,
      description: config.service3Description,
      icon: Cloud,
      badge: config.service3Badge,
      features: ['System Integration', 'API Development', 'Migration Support'],
      learnMore: config.service3LearnMore,
      link: config.service3Link,
    },
    {
      id: 'business-analytics',
      title: config.service4Title,
      description: config.service4Description,
      icon: Palette,
      badge: null,
      features: ['Data Visualization', 'Reporting', 'Predictive Models'],
      learnMore: config.service4LearnMore,
      link: config.service4Link,
    },
    {
      id: 'project-management',
      title: config.service5Title,
      description: config.service5Description,
      icon: BarChart3,
      badge: null,
      features: ['Agile Methodology', 'Risk Management', 'Stakeholder Communication'],
      learnMore: config.service5LearnMore,
      link: config.service5Link,
    },
    {
      id: 'quality-assurance',
      title: config.service6Title,
      description: config.service6Description,
      icon: Shield,
      badge: null,
      features: ['Testing Protocols', 'Quality Standards', 'Continuous Improvement'],
      learnMore: config.service6LearnMore,
      link: config.service6Link,
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            <span data-editable="badge">{config.badge}</span>
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="mainTitle">{config.mainTitle}</span>
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              <span data-editable="mainTitleHighlight">{config.mainTitleHighlight}</span>
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            <span data-editable="mainDescription">{config.mainDescription}</span>
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <Card
                key={service.id}
                className="group relative overflow-hidden border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                {/* Background Gradient on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <CardHeader className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="size-6 text-primary" />
                    </div>
                    {service.badge && (
                      <Badge variant="secondary" className="text-xs">
                        <span data-editable={`service${index + 1}Badge`}>{service.badge}</span>
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    <span data-editable={`service${index + 1}Title`}>{service.title}</span>
                  </CardTitle>
                </CardHeader>

                <CardContent className="relative space-y-4">
                  <CardDescription className="text-base leading-relaxed">
                    <span data-editable={`service${index + 1}Description`}>
                      {service.description}
                    </span>
                  </CardDescription>

                  {/* Features List */}
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-muted-foreground">
                        <div className="size-1.5 rounded-full bg-primary mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Learn More Link */}
                  <Button
                    variant="ghost"
                    className="w-full group/btn justify-between hover:bg-primary/10"
                    onClick={() => navigate(service.link)}
                    data-editable-href={`service${index + 1}Link`}
                    data-href={service.link}
                  >
                    <span data-editable={`service${index + 1}LearnMore`}>{service.learnMore}</span>
                    <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" />
                  </Button>
                </CardContent>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/20 transition-colors duration-300 pointer-events-none" />
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">
            <span data-editable="bottomQuestion">{config.bottomQuestion}</span>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => navigate(config.primaryCTAHref)}
              data-editable-href="primaryCTAHref"
              data-href={config.primaryCTAHref}
            >
              <span data-editable="primaryCTA">{config.primaryCTA}</span>
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate(config.secondaryCTAHref)}
              data-editable-href="secondaryCTAHref"
              data-href={config.secondaryCTAHref}
            >
              <span data-editable="secondaryCTA">{config.secondaryCTA}</span>
              <ArrowRight className="ml-2 size-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
