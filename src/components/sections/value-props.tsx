import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldCheck, Sparkles, Truck, Workflow } from 'lucide-react';

const valueProps = [
  {
    icon: Sparkles,
    title: 'Premium product storytelling',
    description: 'Rich cards, motion, and hierarchy designed to elevate the catalog and reduce friction.'
  },
  {
    icon: ShieldCheck,
    title: 'Secure checkout flows',
    description: 'Auth.js, middleware protection, and Stripe-ready backend pathways for safe transactions.'
  },
  {
    icon: Truck,
    title: 'Operational clarity',
    description: 'Orders, carts, and fulfillment entities are modeled for scale from the first migration.'
  },
  {
    icon: Workflow,
    title: 'Composable architecture',
    description: 'Route groups, shared shells, reusable UI, and server services keep the system maintainable.'
  }
];

export function ValuePropsSection() {
  return (
    <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="container grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {valueProps.map((item) => {
          const Icon = item.icon;

          return (
            <Card key={item.title} className="border-border/70 bg-card/80 backdrop-blur-xl">
              <CardHeader>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                  <Icon className="h-5 w-5" />
                </div>
                <CardTitle>{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-6 text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}