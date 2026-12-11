# homebridge-bosch-room-climate-control

<img src="accessory.png" width="210" align="right" alt="HomeKit integration for Bosch room climate control">

This [Homebridge](https://github.com/homebridge/homebridge) plugin implements **room climate control** in HomeKit through a **virtual thermostat**. Events from the Bosch Smart Home Controller (BSHC) are consumed via long polling, which means that all **changes** also from outside of HomeKit (e.g., physical control of a room thermostat or radiator thermostat, updates made via the Bosch Smart Home App, a change of the room temperature, etc.) are **immediately reflected** and updated **in HomeKit**, without a manual refresh or accessory update.

> Note: This plugin has only been tested manually with Radiator Thermostats II and is at an early stage where unexpected behavior may occur

## This branch: `homebridge-pi` (deploy branch)

This branch exists to install the plugin straight from this fork into a Homebridge installation. It is `user-defined-states` plus one commit that sets `"private": true` in `package.json`.

`"private": true` stops the Homebridge UI from checking npm for updates of this package. Without it, the UI would offer the upstream npm version as an "update" (also via "Update all") and replace this build. **Never merge that commit upstream**, it also blocks `npm publish`.

The Homebridge UI cannot update a plugin installed from git, so updates are done on the command line. The paths below are those of a standard `hb-service` installation (e.g. the Homebridge Raspberry Pi image).

### Install or update

1. Bring the deploy branch up to date and push it:

   ```sh
   git switch homebridge-pi
   git merge user-defined-states
   git push
   ```

2. On the Homebridge host, install from git (npm builds the plugin via its `prepare` script):

   ```sh
   cd /var/lib/homebridge
   sudo -u homebridge -H env PATH=/opt/homebridge/bin:/usr/bin:/bin \
     npm install "git+https://github.com/BernhardBln/homebridge-bosch-room-climate-control.git#homebridge-pi"
   ```

   `/opt/homebridge/bin` must come first in `PATH`, so that Homebridge's own Node.js and npm are used rather than the system ones.

3. Restart Homebridge:

   ```sh
   sudo systemctl restart homebridge
   ```

To go back to the npm version, run `sudo hb-service add homebridge-bosch-room-climate-control@latest` and restart Homebridge.

## Why not use the built-in HomeKit integration?

The official and built-in HomeKit integration for Bosch Smart Home thermostats is functionally limited. Currently it is not possible to control thermostats that are grouped into a room (room climate control), to switch between manual and automatic mode, or to turn the heating on and off.

## Getting Started

1. Set the system password and the IP address of the BSHC via the Homebridge UI
2. Press the pairing button
3. Start the plugin (restart Homebridge)

> The system password can be removed again after the pairing process finished successfully.

## Settings

See [`config.schema.json`](config.schema.json)

## Features

- **Switch mode** between manual and automatic
  - Mode `AUTO` sets the operation mode to automatic (using the defined schedules for the room climate)
  - Mode `HEAT` sets the operation mode to manual (heating to the defined target temperature)
- **Pause heating**
  - Mode `OFF` sets the room control mode to off (pauses heating, setting the target temperature to 5°C)
- **Set the target temparature**
  - While in `AUTO` mode: set until the next scheduled target temperature change
  - While in `HEAT` mode: set until the next manual target temperature or operation mode change
- **Update measured temperature changes in realtime** through events from the BSHC
- **Reflect operation mode or target temperature changes immediately** through events from the BSHC, also when set from outside (e.g., through the Bosch Smart Home app, or on a physical device)
- **Add/remove new/unavilable room climate control devices automatically** in periodic check
- **Set devices to unavailable** if state cannot be fetched in periodic syncs, or if the current temperature is not available
- **User-defined states from the Bosch App**
  - When enabled in the configuration, user-defined states from the Bosch App are exposed as switches in HomeKit.
  - This unlocks a long-missing feature of the Bosch App: automations based on people arriving or leaving the house.
  - For example, you can arm the alarm when the last person leaves or switch heating schedules.
  - HomeKit provides flexible conditions, such as specific people or everyone arriving or leaving.
  - Bosch App states can also be changed by automations triggered by events not available in HomeKit (e.g. alarms or water leaks) and then used to drive HomeKit automations.
  - If you use first-generation climate controls or prefer Bosch’s official climate integration, you can disable climate control exposure in the configuration.

**Note for scenes and automations**

In case you want to configure scenes or automations that switch between the thermostat modes (auto/heat/off), please make sure to use a third party app for the configuration – like [Eve for Matter & HomeKit](https://www.evehome.com/eve-app) – and omit setting the target temperature in the automation.

- This will make sure that the scene detects the correct state, ashe BSHC will apply your scheduled temperature changes and the scene will show as inactive/active unexpectedly
- This will prevent unexpected behavior, as the target temperature cannot be set on Bosch thermostats that are turned off, but the automation will try to apply it

## Credits

- [bosch-smart-home-bridge](https://github.com/holomekc/bosch-smart-home-bridge) (API client)
- [Bosch Smart Home Controller Local API](https://github.com/BoschSmartHome/bosch-shc-api-docs) (API documentation)

## Contributing

Please consider opening a PR if you have suggestions for improvements or spot a potential bug

