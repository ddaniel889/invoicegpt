export const handleSaveUpgrade = async (stripe, elements, billingDetails, user, dispatch, CardNumberElement, setMessage, updateAccount, attachCustomPaymentMethod, t) => {
  try {
    // Siempre actualizar los billingDetails primero
    const userDataToSave = {
      id: user.id,
      billingDetails: billingDetails,
    };

    let message = t('billing.billingDetailsUpdated');

    // Si hay elementos de tarjeta, intentar crear método de pago
    if (CardNumberElement && elements.getElement(CardNumberElement)) {
      const { paymentMethod } = await stripe.createPaymentMethod({
        type: 'card',
        card: elements.getElement(CardNumberElement),
        billing_details: {
          email: billingDetails.email,
          address: {
            country: billingDetails.country,
            postal_code: billingDetails.zipCode
          }
        }
      });

      console.log('user al crear paymethod', user);
      
      if (paymentMethod) {
        // Verificar si es el primer método de pago del usuario
        const isFirstPaymentMethod = !user.payMethod || user.payMethod.length === 0;
        
        // Agregar el método de pago a los datos del usuario
        userDataToSave.payMethod = [
          ...(user.payMethod || []),
          {
            id: paymentMethod?.id,
            brand: paymentMethod?.card?.brand,
            last4: paymentMethod?.card?.last4,
            exp_month: paymentMethod?.card?.exp_month,
            exp_year: paymentMethod?.card?.exp_year,
            country: paymentMethod?.card?.country,
            funding: paymentMethod?.card?.funding,
            type: "creditCard",
            default: isFirstPaymentMethod, // Marcar como default si es el primero
            createdAt: Date.now()
          }
        ];

        // Si es el primer método de pago, asegurar que solo este tenga default: true
        if (isFirstPaymentMethod) {
          console.log('✅ [PAYMENT] Primer método de pago creado, marcado como default');
        } else {
          console.log('✅ [PAYMENT] Método de pago adicional creado');
          
          // Asegurar que solo un método de pago tenga default: true
          // Si el nuevo método se marca como default, quitar default de los demás
          if (userDataToSave.payMethod[userDataToSave.payMethod.length - 1].default) {
            userDataToSave.payMethod.forEach((pm, index) => {
              if (index !== userDataToSave.payMethod.length - 1) {
                pm.default = false;
              }
            });
            console.log('🔄 [PAYMENT] Método de pago anterior marcado como no default');
          }
        }

        console.log("saving1 user data 2", userDataToSave);
        
        // Intentar adjuntar el método de pago a Stripe
        const response = await dispatch(attachCustomPaymentMethod({
          id: paymentMethod.id,
          type: paymentMethod.type,
          brand: paymentMethod.card.brand,
          last4: paymentMethod.card.last4,
          exp_month: paymentMethod.card.exp_month,
          exp_year: paymentMethod.card.exp_year,
          country: paymentMethod.card.country,
        }));

        console.log("response", response);
        
        if (response?.payload?.success) {
          message = t('payment.paymentMethodValidated');
        } else {
          message = t('payment.billingUpdatedPaymentFailed');
        }
      }
    }

    // Un solo updateAccount para todos los casos
    dispatch(updateAccount({ data: userDataToSave }));
    setMessage(message);
    
  } catch (error) {
    console.error('Error en handleSaveUpgrade:', error);
    setMessage(t('common.errorProcessingRequest'));
  }
};