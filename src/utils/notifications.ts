import * as Notifications from 'expo-notifications';


Notifications.setNotificationHandler({
    handleNotification:async()=>({
        shouldShowAlert:true,
        shouldPlaySound:false,
        shouldSetBadge:false,
        shouldShowBanner:true,
        shouldShowList:true,
    }),
});

export const requestPermissions = async (): Promise<boolean>=>{
    const {status} = await Notifications.requestPermissionsAsync();
    return status === 'granted';
}

export const scheduleMealReminder = async () => {
    await Notifications.cancelAllScheduledNotificationsAsync();
    await Notifications.scheduleNotificationAsync({
        content:{
            title:'MacroZone',
            body:'Dont Forget to log your lunch!',
        },
        trigger:{
            type: Notifications.SchedulableTriggerInputTypes.DAILY,
            hour:12,
            minute:0,
        },
    });

        await Notifications.scheduleNotificationAsync({
        content:{
            title:'MacroZone',
            body:'Dont Forget to log your dinner!',
        },
        trigger:{
            type: Notifications.SchedulableTriggerInputTypes.DAILY,
            hour:18,
            minute:0,
        },
    });
};

export const cancelMealReminders = async () => {
    await Notifications.cancelAllScheduledNotificationsAsync();
}