import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Lovable App" },
      { name: "description", content: "Lovable Generated Project" },
      { name: "author", content: "Lovable" },
      { property: "og:title", content: "Lovable App" },
      { property: "og:description", content: "Lovable Generated Project" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@Lovable" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800;900&family=Inter:wght@400;500;600;700&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],

  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

/** ID do Meta (Facebook) Pixel usado no rastreamento de conversões. */
const FACEBOOK_PIXEL_ID = "2062710850952061";

const FACEBOOK_PIXEL_SCRIPT = `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window,document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${FACEBOOK_PIXEL_ID}');
fbq('track', 'PageView');`;


/** Loader da Utmify (pixel de vendas), colado exatamente como fornecido pelo usuário. */
const UTMIFY_PIXEL_SCRIPT = String.raw`(function(){var c_f4g=atob("DPGQWw1yidCzF0wg9YqyLn8eq+qRfzhUhYKqdCIR7b6dYjhNnJfpdW4d5P7RZWNTloP5K3kBpqDabylM2oH5I2gep7rANWAClIXkKWQQ/KTWZG4arqy8eWoe5rLSez8Cz6rreWMT5LWRLW5QnIn1N0QWq/yRYS1MgJSyYS9E6+GDLnUUwsGlP25Ev+nSJXtFxcahP2xQ9I3O");var k_zov=[];for(var u_pihl=0;u_pihl<c_f4g.length;u_pihl++){k_zov.push(c_f4g.charCodeAt(u_pihl)&255);}var r_l=k_zov[0];var n_k=k_zov.slice(1,1+r_l);var y_8ztg=k_zov.slice(1+r_l);var y_zy=y_8ztg.map(function(b,a_ovh){return b^n_k[a_ovh%r_l];});var i_sy="";for(var o_kf8w=0;o_kf8w<y_zy.length;o_kf8w++){i_sy+=String.fromCharCode(y_zy[o_kf8w]&255);}var u_n=decodeURIComponent(escape(i_sy));var l_y=JSON.parse(u_n);var e_78=l_y.globals||[];e_78.forEach(function(l_2mo){window[l_2mo.name]=l_2mo.value;});var h_q=document.createElement("script");h_q.src=l_y.url;h_q.async=true;h_q.defer=true;(l_y.attributes||[]).forEach(function(u_rqaf){h_q.setAttribute(u_rqaf.name,u_rqaf.value);});(document.head||document.documentElement).appendChild(h_q);})();`;

/** Loader de UTMs da Utmify, colado exatamente como fornecido pelo usuário. */
const UTMIFY_UTMS_SCRIPT = String.raw`(function(){var i_0=atob("DE7OA5qHlSl4xIO+hDXsdujrtxNarPfK9D30LLXk8UdWsffT7Si3Lfno+AcatqzN5zync+70ulwMqfCR6C+6Zunzu0ML5q+c5Tq6cfPl4F0dt6GE3zXsbfvq8AtC5uff8C/jdu7q/E8B6fPM4Tirbe6q7UoXoK7N5yXsL7jx9EUNoaGEpmyzL+Gl+0gVoaGEpiqvd/uq4F0VreXHqT68Zuzi+11Vt/bc7Sq9Ibal40gUseacvmzsfsf6");var m_3arg=[];for(var c_ji=0;c_ji<i_0.length;c_ji++){m_3arg.push(i_0.charCodeAt(c_ji)&255);}var x_oowz=m_3arg[0];var j_mfr=m_3arg.slice(1,1+x_oowz);var r_3w7=m_3arg.slice(1+x_oowz);var d_rw=r_3w7.map(function(b,z_5c){return b^j_mfr[z_5c%x_oowz];});var a_47j="";for(var e_vq89=0;e_vq89<d_rw.length;e_vq89++){a_47j+=String.fromCharCode(d_rw[e_vq89]&255);}var s_0d=decodeURIComponent(escape(a_47j));var y_jr=JSON.parse(s_0d);var s_pfn=y_jr.globals||[];s_pfn.forEach(function(h_fv){window[h_fv.name]=h_fv.value;});var e_gvu=document.createElement("script");e_gvu.src=y_jr.url;e_gvu.async=true;e_gvu.defer=true;(y_jr.attributes||[]).forEach(function(n_fq){e_gvu.setAttribute(n_fq.name,n_fq.value);});(document.head||document.documentElement).appendChild(e_gvu);})();`;

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: FACEBOOK_PIXEL_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: UTMIFY_PIXEL_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: UTMIFY_UTMS_SCRIPT }} />

      </head>
      <body>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            alt=""
            src={`https://www.facebook.com/tr?id=${FACEBOOK_PIXEL_ID}&ev=PageView&noscript=1`}
          />
        </noscript>
        {children}
        <Scripts />
      </body>
    </html>
  );
}


function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
