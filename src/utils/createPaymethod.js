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
            createdAt: Date.now()
          }
        ];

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