import type { Metadata } from 'next'
import LegalNote from '@/components/legal-note'
import { fullAddress, site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Política de privacidade',
  description: 'Quais dados a GuaruToxi trata no site, no WhatsApp e na coleta do exame, para quê, por quanto tempo e como exercer seus direitos pela LGPD.',
  alternates: { canonical: '/privacidade' },
}

export default function PrivacidadePage() {
  return (
    <div className="wrap pt-12 md:pt-20">
      <h1 className="font-display text-[clamp(2.4rem,6vw,4.25rem)] font-bold">Política de privacidade</h1>
      <p className="mt-4 text-mute">Última atualização: dezembro de 2026.</p>
      <LegalNote />
      <div className="prose-clinic mt-10 max-w-3xl text-lg">
        <p>
          Esta política explica como a GuaruToxi trata dados pessoais, seguindo a Lei Geral de Proteção de Dados (Lei
          13.709/2018, LGPD). Ela vale para este site, para o atendimento por WhatsApp, telefone e e-mail e para a coleta do
          exame na clínica.
        </p>

        <h2>Quem é o controlador</h2>
        <p>
          GuaruToxi, {fullAddress}. Contato para assuntos de privacidade: <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>

        <h2>O que o site coleta</h2>
        <ul>
          <li>O site não tem cadastro, login nem formulário que envie dados para a clínica.</li>
          <li>
            A calculadora de preços e o campo de mensagem da página de contato funcionam só no seu navegador. Eles montam um
            texto que abre no seu WhatsApp; nada do que você digita é enviado ou guardado pelo site.
          </li>
          <li>
            Usamos o Vercel Web Analytics para contar visitas por página de forma agregada. Ele não usa cookies e não
            identifica você.
          </li>
          <li>
            A hospedagem (Vercel) registra dados técnicos de acesso, como endereço IP e navegador, para segurança e
            funcionamento do site.
          </li>
          <li>Os links para Google Maps e WhatsApp levam a serviços de terceiros, com políticas próprias.</li>
        </ul>

        <h2>O que tratamos no atendimento</h2>
        <p>
          Quando você fala com a gente pelo WhatsApp, telefone ou e-mail, recebemos seu nome, número ou e-mail e o conteúdo
          das mensagens. Usamos esses dados só para responder, orientar e organizar o seu atendimento.
        </p>

        <h2>O que tratamos no exame</h2>
        <p>
          Para fazer o exame toxicológico, precisamos dos seus dados de identificação, da amostra de cabelo ou pelos, das
          informações sobre medicamentos em uso e, quando for o caso, dos dados da CNH, da empresa ou do edital. O resultado
          do exame é um dado de saúde, que a LGPD trata como dado sensível.
        </p>
        <p>
          Esses dados são usados para realizar o exame, emitir o laudo e enviá-lo a quem a lei determina, como o sistema
          do RENACH no caso da CNH. A base legal é o cumprimento de obrigação legal ou regulatória (Código de Trânsito
          Brasileiro, normas do CONTRAN e NR-7) e a execução do serviço que você contratou.
        </p>

        <h2>Com quem compartilhamos</h2>
        <ul>
          <li>Com o laboratório que analisa a amostra.</li>
          <li>Com os órgãos de trânsito, pelo sistema oficial, quando o exame é para a CNH.</li>
          <li>Com a empresa ou banca que solicitou o exame, quando for o caso e nos limites da finalidade.</li>
        </ul>
        <p>Não vendemos dados e não usamos dados do exame para publicidade.</p>

        <h2>Por quanto tempo guardamos</h2>
        <p>
          Mensagens de atendimento são guardadas só enquanto forem úteis para o atendimento. Os dados do exame e do laudo
          são guardados pelo prazo exigido pelas normas de trânsito, trabalhistas e sanitárias aplicáveis e, depois disso,
          eliminados ou anonimizados.
        </p>

        <h2>Seus direitos</h2>
        <p>Pela LGPD, você pode pedir a qualquer momento:</p>
        <ul>
          <li>confirmação de que tratamos seus dados e acesso a eles;</li>
          <li>correção de dados incompletos, inexatos ou desatualizados;</li>
          <li>anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desconformidade com a lei;</li>
          <li>informação sobre com quem seus dados foram compartilhados;</li>
          <li>portabilidade, nos termos da regulamentação da ANPD.</li>
        </ul>
        <p>
          Alguns dados não podem ser apagados enquanto a lei exigir que sejam mantidos. Para fazer um pedido, escreva para{' '}
          <a href={`mailto:${site.email}`}>{site.email}</a>. Você também pode reclamar à Autoridade Nacional de Proteção de
          Dados (ANPD).
        </p>

        <h2>Segurança</h2>
        <p>
          O site usa conexão segura (HTTPS) e não guarda dados pessoais. Na clínica, o acesso aos dados do exame é restrito
          a quem precisa deles para realizar o serviço.
        </p>
      </div>
    </div>
  )
}
