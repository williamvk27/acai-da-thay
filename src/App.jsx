import { useEffect, useState } from 'react'
import {
  Header,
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
} from './components'
import * as config from './config/store.js'
import { toppingIcons } from './icons/toppings.jsx'
import { extraIcons } from './icons/extras.jsx'
import { money } from './utils/format.js'
import { whatsappLink } from './utils/whatsapp.js'
import { buildOrderMessage, itemDetails, itemTotal, orderTotal, unitCount, unitPrice } from './utils/order.js'
import { useCart } from './hooks/useCart.js'

const { store, sizes, toppings, sauces, extras } = config
const extraValues = extras.map((e) => e.value)

/** Açaí "em branco" do montador. */
const emptyBuild = () => ({ size: sizes[0].value, toppings: [], sauce: sauces[0], extras: [], qty: 1 })

/** Adiciona ou remove um item de uma lista mantendo a ordem do cardápio. */
const toggle = (list, catalog, value, checked) => {
  const next = checked ? [...list, value] : list.filter((item) => item !== value)
  return catalog.filter((item) => next.includes(item))
}

export default function App() {
  const cart = useCart({ maxQty: store.maxQty })
  const [build, setBuild] = useState(emptyBuild)
  const [feedback, setFeedback] = useState(null) // texto temporário no botão ("ADICIONADO ✓")
  const [editingId, setEditingId] = useState(null)

  const update = (patch) => setBuild((b) => ({ ...b, ...patch }))
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  useEffect(() => {
    if (!feedback) return
    const timer = setTimeout(() => setFeedback(null), 1800)
    return () => clearTimeout(timer)
  }, [feedback])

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

  const addToCart = () => {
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

  // Sacola vazia → envia o açaí da tela (fluxo de 1 açaí continua sem passo extra).
  const orderItems = hasCart ? cart.items : [build]
  const total = money(orderTotal(orderItems))
  const message = buildOrderMessage({ storeName: store.name, items: orderItems, pickup: store.pickup })

  return (
    <>
      <Header {...config.header} />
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

          <FormSection step={1} title="Escolha o tamanho" hint="Selecione uma opção para começar.">
            <OptionGrid columns={3}>
              {sizes.map((s) => (
                <SizeOption
                  key={s.value}
                  name="size"
                  {...s}
                  checked={build.size === s.value}
                  onChange={(size) => update({ size })}
                />
              ))}
            </OptionGrid>
          </FormSection>

          <FormSection step={2} title="Acompanhamentos" hint="Marque quantos quiser.">
            <OptionGrid>
              {toppings.map((t) => (
                <CheckOption
                  key={t}
                  name="topping"
                  value={t}
                  icon={toppingIcons[t]}
                  checked={build.toppings.includes(t)}
                  onChange={(v, c) => update({ toppings: toggle(build.toppings, toppings, v, c) })}
                />
              ))}
            </OptionGrid>
          </FormSection>

          <FormSection step={3} title="Escolha a cobertura" hint="Selecione uma opção.">
            <SelectField
              id="sauce"
              label="Escolha a cobertura"
              options={sauces}
              value={build.sauce}
              onChange={(sauce) => update({ sauce })}
            />
          </FormSection>

          <FormSection step={4} title="Quer algum adicional?" hint="Os valores são somados ao pedido.">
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
              <Button variant="secondary" onClick={isEditing ? saveEditing : addToCart} className="flex-1">
                {feedback ??
                  (isEditing ? (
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
          className={hasCart ? '' : 'mobile:order-[-1]'}
          rows={
            hasCart
              ? [{ label: store.pickup.label, value: store.pickup.value }]
              : [
                  { label: 'Tamanho', value: build.size },
                  { label: 'Acompanhamentos', value: build.toppings.length ? build.toppings.join(', ') : 'Nenhum' },
                  { label: 'Cobertura', value: build.sauce },
                  { label: 'Adicionais', value: build.extras.length ? build.extras.join(', ') : 'Nenhum' },
                  { label: 'Quantidade', value: `${build.qty} × ${money(unitPrice(build))}` },
                  { label: store.pickup.label, value: store.pickup.value },
                ]
          }
          total={total}
          action={{ label: 'ENVIAR PEDIDO PELO WHATSAPP', href: whatsappLink(store.whatsapp.number, message) }}
          notice="Seu pedido será enviado para confirmação. Acompanhamentos à vontade, já inclusos no preço."
          contact={{ label: 'WhatsApp', value: store.whatsapp.display }}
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
          {hasCart && !isEditing && buildIsDirty && (
            <Notice className="my-3">
              Você montou um açaí que ainda não está na sacola. Toque em <b>Adicionar à sacola</b> para incluí-lo.
            </Notice>
          )}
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
