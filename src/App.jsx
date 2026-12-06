import { useEffect, useState } from 'react'
import {
  Header,
  ThemeToggle,
  Hero,
  Card,
  FormSection,
  OptionGrid,
  SizeOption,
  CheckOption,
  SelectField,
  QuantityStepper,
  Button,
  CartItem,
  Notice,
  OrderSummary,
  MobileCartBar,
  Footer,
  SplashIntro,
} from './components'
import * as config from './config/store.js'
import { toppingIcons, completeIcon } from './icons/toppings.jsx'
import { extraIcons } from './icons/extras.jsx'
import { BagIcon, BagWithCount, WhatsAppIcon } from './icons/ui.jsx'
import AcaiCups from './icons/AcaiCups.jsx'
import ToppingsScene from './icons/ToppingsScene.jsx'
import SauceBottles from './icons/SauceBottles.jsx'
import ExtrasBadge from './icons/ExtrasBadge.jsx'
import { money } from './utils/format.js'
import { whatsappLink } from './utils/whatsapp.js'
import {
  buildOrderMessage,
  isComplete,
  itemDetails,
  itemTotal,
  orderTotal,
  toppingsText,
  unitCount,
  unitPrice,
  withItem,
} from './utils/order.js'
import { useCart } from './hooks/useCart.js'
import { useTheme } from './hooks/useTheme.js'

const { store, sizes, toppings, sauces, extras } = config
const extraValues = extras.map((e) => e.value)

/** Açaí "em branco" do montador. Começa sem tamanho: o cliente precisa escolher (evita pedir 200 ml sem querer). */
const emptyBuild = () => ({ size: null, toppings: [], sauce: sauces[0], extras: [], qty: 1 })

/** Adiciona ou remove um item de uma lista mantendo a ordem do cardápio. */
const toggle = (list, catalog, value, checked) => {
  const next = checked ? [...list, value] : list.filter((item) => item !== value)
  return catalog.filter((item) => next.includes(item))
}

export default function App() {
  const cart = useCart({ maxQty: store.maxQty })
  const theme = useTheme()
  const [build, setBuild] = useState(emptyBuild)
  const [feedback, setFeedback] = useState(null) // texto temporário no botão ("ADICIONADO ✓")
  const [editingId, setEditingId] = useState(null)
  const [sizeAlert, setSizeAlert] = useState(0) // > 0: aviso de "escolha um tamanho" (o número reinicia a tremidinha)
  const [askPending, setAskPending] = useState(false) // pergunta "e o açaí montado fora da sacola?" ao enviar
  const [cascade, setCascade] = useState(false) // "Completo" acabou de marcar tudo: os ícones pulam em sequência

  const update = (patch) => setBuild((b) => ({ ...b, ...patch }))
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  useEffect(() => {
    if (!feedback) return
    const timer = setTimeout(() => setFeedback(null), 1800)
    return () => clearTimeout(timer)
  }, [feedback])

  useEffect(() => {
    if (!cascade) return
    const timer = setTimeout(() => setCascade(false), 1200)
    return () => clearTimeout(timer)
  }, [cascade])

  // Opção "Completo": marca todos os acompanhamentos (ou limpa todos ao desmarcar)
  const allToppings = isComplete(build.toppings)
  const someToppings = build.toppings.length > 0 && !allToppings
  const toggleComplete = (checked) => {
    update({ toppings: checked ? [...toppings] : [] })
    setCascade(checked)
  }

  const hasCart = cart.items.length > 0
  const editingItem = cart.items.find((i) => i.id === editingId)
  const isEditing = Boolean(editingItem)
  const defaults = emptyBuild()
  const buildIsDirty =
    build.size !== defaults.size ||
    build.sauce !== defaults.sauce ||
    build.toppings.length > 0 ||
    build.extras.length > 0 ||
    build.qty !== 1

  /** Avisa que falta o tamanho: rola até o passo 1 e destaca a instrução. */
  const requireSize = () => {
    setSizeAlert((n) => n + 1)
    scrollTo('order-form')
  }

  const addToCart = () => {
    if (!build.size) return requireSize()
    cart.add(build)
    setBuild(emptyBuild())
    setFeedback('ADICIONADO ✓')
    scrollTo('order-form')
  }

  /** Carrega um item da sacola no formulário para alterar. */
  const startEditing = (item) => {
    if (!isEditing && buildIsDirty && !window.confirm('Descartar o açaí que você está montando para editar este item?'))
      return
    setBuild({ size: item.size, toppings: [...item.toppings], sauce: item.sauce, extras: [...item.extras], qty: item.qty })
    setEditingId(item.id)
    setFeedback(null)
    scrollTo('order-form')
  }

  const stopEditing = () => {
    setEditingId(null)
    setBuild(emptyBuild())
  }

  const saveEditing = () => {
    cart.replace(editingId, build)
    stopEditing()
    setFeedback('ALTERAÇÃO SALVA ✓')
    scrollTo('pedido')
  }

  const removeItem = (id) => {
    cart.remove(id)
    if (id === editingId) stopEditing()
  }

  const clearCart = () => {
    if (!window.confirm('Remover todos os itens da sacola?')) return
    cart.clear()
    if (isEditing) stopEditing()
  }

  // Sacola vazia → envia o açaí da tela (fluxo de 1 açaí continua sem passo extra), desde que tenha tamanho.
  const orderItems = hasCart ? cart.items : [build]
  const total = money(orderTotal(orderItems))
  const canSend = hasCart || Boolean(build.size)
  const linkFor = (items) =>
    whatsappLink(store.whatsapp.number, buildOrderMessage({ storeName: store.name, items, pickup: store.pickup }))

  // Açaí montado (com tamanho) fora da sacola enquanto já existe sacola: só perguntamos na hora de enviar.
  const hasPending = hasCart && !isEditing && Boolean(build.size)
  const showPendingQuestion = askPending && hasPending
  const openWhatsApp = (items) => {
    setAskPending(false)
    window.open(linkFor(items), '_blank', 'noopener,noreferrer')
  }
  const addPendingAndSend = () => {
    const items = withItem(cart.items, build, store.maxQty)
    cart.add(build)
    setBuild(emptyBuild())
    setFeedback('ADICIONADO ✓')
    openWhatsApp(items)
  }

  return (
    <>
      <SplashIntro logoSrc={config.header.logoSrc} logoAlt={config.store.name} tagline={config.header.tagline} />
      <Header {...config.header} tools={<ThemeToggle theme={theme.theme} onToggle={theme.toggle} />} />
      <Hero {...config.hero} />

      <main
        id="monte"
        className="relative z-[2] mx-auto mt-[-28px] mb-0 grid max-w-[1080px] grid-cols-[minmax(0,1fr)_320px] items-start gap-[22px] px-5 pb-[60px] mobile:mt-[-22px] mobile:grid-cols-1 mobile:gap-[14px] mobile:px-[13px] mobile:pb-10"
      >
        <Card
          as="form"
          id="order-form"
          className="scroll-mt-4 p-6 mobile:px-[15px] mobile:py-[19px]"
          onSubmit={(e) => e.preventDefault()}
        >
          {isEditing && (
            <Notice className="mb-[22px]" action={{ label: 'Cancelar edição', onClick: stopEditing }}>
              Você está editando o item <b>{`${editingItem.qty}x ${editingItem.size}`}</b> da sacola. Faça as mudanças e
              toque em <b>Salvar alterações</b>.
            </Notice>
          )}

          <FormSection
            step={1}
            title="Escolha o tamanho"
            hint="Selecione uma opção para começar."
            // mesmo texto, só fica vermelho e treme: o cabeçalho não muda de tamanho
            hintKey={sizeAlert}
            hintClassName={sizeAlert ? 'text-alert! animate-shake motion-reduce:animate-none' : ''}
            // a `key` muda a cada tamanho escolhido, e os copos se enchem de novo
            aside={<AcaiCups key={build.size} className="block h-[46px] w-auto xs:h-[38px]" />}
            asideClassName="max-[360px]:hidden"
          >
            <OptionGrid columns={3}>
              {sizes.map((s) => (
                <SizeOption
                  key={s.value}
                  name="size"
                  {...s}
                  checked={build.size === s.value}
                  onChange={(size) => {
                    update({ size })
                    setSizeAlert(0)
                  }}
                />
              ))}
            </OptionGrid>
          </FormSection>

          <FormSection
            step={2}
            title="Acompanhamentos"
            hint="Marque quantos quiser."
            aside={
              // a `key` muda a cada acompanhamento marcado/desmarcado, e a cena dá um pulinho
              <span key={build.toppings.join('|')} className="flex animate-hop motion-reduce:animate-none">
                <ToppingsScene className="block h-[46px] w-auto xs:h-[38px]" />
              </span>
            }
            asideClassName="max-[360px]:hidden"
          >
            <OptionGrid>
              <CheckOption
                name="topping-all"
                value="Completo"
                label={
                  <>
                    {/* em cartão estreito o texto encurta para não quebrar linha */}
                    <b>Completo</b> <span className="text-muted">· todos</span>
                    <span className="text-muted @max-[300px]/card:hidden"> os acompanhamentos</span>
                  </>
                }
                icon={completeIcon}
                checked={allToppings}
                indeterminate={someToppings}
                onChange={(_, c) => toggleComplete(c)}
                className="col-span-full"
              />
              {toppings.map((t, i) => (
                <CheckOption
                  key={t}
                  name="topping"
                  value={t}
                  icon={toppingIcons[t]}
                  checked={build.toppings.includes(t)}
                  iconDelay={cascade ? 0.05 * (i + 1) : 0}
                  onChange={(v, c) => update({ toppings: toggle(build.toppings, toppings, v, c) })}
                />
              ))}
            </OptionGrid>
          </FormSection>

          <FormSection
            step={3}
            title="Escolha a cobertura"
            hint="Selecione uma opção."
            aside={<SauceBottles selected={build.sauce} className="block h-[46px] w-auto xs:h-[38px]" />}
            asideClassName="max-[360px]:hidden"
          >
            <SelectField
              id="sauce"
              label="Escolha a cobertura"
              options={sauces}
              value={build.sauce}
              onChange={(sauce) => update({ sauce })}
            />
          </FormSection>

          <FormSection
            step={4}
            title="Quer algum adicional?"
            hint="Os valores são somados ao pedido."
            aside={
              // a `key` muda a cada adicional marcado/desmarcado, e o ícone dá um pulinho
              <span key={build.extras.join('|')} className="flex animate-hop motion-reduce:animate-none">
                <ExtrasBadge className="block h-[46px] w-auto xs:h-[38px]" />
              </span>
            }
            asideClassName="max-[360px]:hidden"
          >
            <OptionGrid>
              {extras.map((e) => (
                <CheckOption
                  key={e.value}
                  name="extra"
                  {...e}
                  icon={extraIcons[e.value]}
                  checked={build.extras.includes(e.value)}
                  onChange={(v, c) => update({ extras: toggle(build.extras, extraValues, v, c) })}
                />
              ))}
            </OptionGrid>
          </FormSection>

          <FormSection
            step={5}
            title="Quantidade"
            hint={
              isEditing
                ? 'Confira a quantidade e salve as alterações.'
                : 'Quer outro açaí diferente? Adicione este à sacola e monte o próximo.'
            }
          >
            <div className="flex items-center gap-[10px] xs:flex-wrap">
              <QuantityStepper value={build.qty} max={store.maxQty} onChange={(qty) => update({ qty })} />
              <Button
                variant="secondary"
                onClick={isEditing ? saveEditing : addToCart}
                className="flex-1"
                iconClassName="min-[761px]:@max-[262px]/btn:hidden mobile:@max-[188px]/btn:hidden"
                icon={
                  // sem tamanho ainda não há o que pôr na sacola: o botão fica só com o texto
                  build.size || feedback || isEditing ? (
                    // bolinha = quantidade que vai entrar na sacola; a `key` reinicia o "pulinho" ao adicionar
                    <BagWithCount
                      key={feedback ?? 'parado'}
                      count={build.qty}
                      size="sm"
                      className={feedback ? 'animate-pop motion-reduce:animate-none' : ''}
                    />
                  ) : null
                }
              >
                {feedback ??
                  (!build.size && !isEditing ? (
                    <>
                      ESCOLHA<span className="mobile:hidden">&nbsp;UM</span>&nbsp;TAMANHO
                    </>
                  ) : isEditing ? (
                    <>
                      SALVAR<span className="mobile:hidden">&nbsp;ALTERAÇÕES</span>&nbsp;· {money(itemTotal(build))}
                    </>
                  ) : (
                    <>
                      ADICIONAR<span className="mobile:hidden">&nbsp;À SACOLA</span>&nbsp;· {money(itemTotal(build))}
                    </>
                  ))}
              </Button>
            </div>
          </FormSection>
        </Card>

        <OrderSummary
          id="pedido"
          title={hasCart ? 'Seu pedido' : 'Resumo do pedido'}
          titleIcon={hasCart ? <BagIcon accent="var(--color-lime)" className="block h-[22px] w-[22px] flex-none" /> : null}
          className={hasCart ? '' : 'mobile:order-[-1]'}
          rows={
            hasCart
              ? [{ label: store.pickup.label, value: store.pickup.value }]
              : [
                  { label: 'Tamanho', value: build.size ?? 'Não escolhido' },
                  { label: 'Acompanhamentos', value: toppingsText(build.toppings) },
                  { label: 'Cobertura', value: build.sauce },
                  { label: 'Adicionais', value: build.extras.length ? build.extras.join(', ') : 'Nenhum' },
                  {
                    label: 'Quantidade',
                    value: build.size ? `${build.qty} × ${money(unitPrice(build))}` : String(build.qty),
                  },
                  { label: store.pickup.label, value: store.pickup.value },
                ]
          }
          total={total}
          action={{
            label: 'ENVIAR PEDIDO PELO WHATSAPP',
            href: canSend ? linkFor(orderItems) : '#monte',
            onClick: !canSend
              ? // sem tamanho e sem sacola: não abre o WhatsApp, leva o cliente ao passo 1
                (e) => {
                  e.preventDefault()
                  requireSize()
                }
              : hasPending
                ? // há um açaí montado fora da sacola: pergunta antes de enviar
                  (e) => {
                    e.preventDefault()
                    setAskPending(true)
                  }
                : undefined,
            // símbolo de 16px colado 6px no texto e laterais de 12px: cabe no painel do computador (área interna 252px)
            icon: <WhatsAppIcon className="-mr-0.5 block h-4 w-4" />,
            className: 'px-3',
            // se a área interna do botão ficar menor que texto + símbolo, o símbolo sai (o texto nunca quebra por causa dele)
            iconClassName: '@max-[249px]/btn:hidden',
          }}
          notice="Seu pedido será enviado para confirmação. Acompanhamentos à vontade, já inclusos no preço."
          contact={{ label: 'WhatsApp', value: store.whatsapp.display }}
          beforeAction={
            showPendingQuestion && (
              <Notice
                className="mb-3"
                actions={[
                  { label: 'Adicionar e enviar', onClick: addPendingAndSend, primary: true },
                  { label: 'Enviar sem ele', onClick: () => openWhatsApp(cart.items) },
                ]}
              >
                Você montou outro açaí (<b>{`${build.qty}x ${build.size}`}</b>) que ainda não está na sacola.
              </Notice>
            )
          }
          secondaryAction={
            hasCart
              ? { label: 'Esvaziar sacola', onClick: clearCart }
              : undefined
          }
        >
          {cart.items.map((item) => (
            <CartItem
              key={item.id}
              title={`${item.qty}x ${item.size}`}
              details={itemDetails(item)}
              price={money(itemTotal(item))}
              qty={item.qty}
              maxQty={store.maxQty}
              active={item.id === editingId}
              onQtyChange={(qty) => {
                cart.setQty(item.id, qty)
                if (item.id === editingId) update({ qty: Math.max(1, Math.min(store.maxQty, qty)) })
              }}
              onEdit={() => startEditing(item)}
              onRemove={() => removeItem(item.id)}
            />
          ))}
        </OrderSummary>
      </main>

      <Footer>{config.footer}</Footer>

      {hasCart && (
        <>
          {/* espaço para a barra fixa não cobrir o rodapé no celular */}
          <div className="hidden h-[72px] mobile:block" />
          <MobileCartBar count={unitCount(cart.items)} total={total} href="#pedido" />
        </>
      )}
    </>
  )
}
