from __future__ import annotations

from typing import Any


ENERGY_USE_MODES: dict[int, str] = {
    1: "SBU",
    2: "SUB",
    3: "UTI",
    4: "SOL",
}

CHARGER_SOURCE_PRIORITIES: dict[int, str] = {
    0: "CSO",
    2: "SNU",
    3: "OSO",
}

GRID_PROTECT_STANDARDS: dict[int, str] = {
    0: "VDE4105",
    1: "UPS",
    2: "APL",
    3: "GEN",
}

BATTERY_TYPES: dict[int, str] = {
    1: "USE",
    2: "LI",
    3: "SLD",
    4: "AGM",
    5: "GEL",
    6: "FLD",
}

SOLAR_USE_AIMS: dict[int, str] = {
    0: "LBU",
    1: "BLU",
}

SOLAR_POWER_BALANCES: dict[int, str] = {
    0: "SBD",
    1: "SBE",
}

CHARGER_WORK_STATES: dict[int, str] = {
    0: "Init",
    1: "SelfTest",
    2: "Work",
    3: "Stop",
}

MPPT_STATES: dict[int, str] = {
    0: "Stop",
    1: "MPPT",
    2: "CurrentLimiting",
}

CHARGING_STATES: dict[int, str] = {
    0: "Stop",
    1: "Absorb",
    2: "Float",
    3: "Equalization",
}

INVERTER_WORK_STATES: dict[int, str] = {
    0: "PowerOn",
    1: "SelfTest",
    2: "OffGrid",
    3: "Grid-Tie",
    4: "ByPass",
    5: "Stop",
    6: "GridCharging",
}

SYSTEM_SETTING_BITS: dict[int, str] = {
    0x0001: "overload_restart_forbid",
    0x0002: "overtemp_restart_forbid",
    0x0004: "overload_bypass_forbid",
    0x0008: "auto_turn_page_forbid",
    0x0010: "grid_buzz_enable",
    0x0020: "buzz_forbid",
    0x0040: "lcd_light_enable",
    0x0080: "record_fault_forbid",
}

CHARGER_ERROR_BITS: dict[int, str] = {
    0: "hardware_protection",
    1: "over_current",
    2: "current_sensor_error",
    3: "over_temperature",
    4: "pv_voltage_high",
    5: "pv_voltage_low",
    6: "battery_voltage_high",
    7: "battery_voltage_low",
    8: "current_uncontrollable",
    9: "parameter_error",
}

CHARGER_WARNING_BITS: dict[int, str] = {
    0: "fan_error",
}

INVERTER_ERROR_1_BITS: dict[int, str] = {
    0: "fan_locked",
    1: "over_temperature",
    2: "battery_voltage_high",
    3: "battery_voltage_low",
    4: "output_short",
    5: "inverter_voltage_high",
    6: "overload_timeout",
    7: "bus_voltage_high",
    8: "bus_soft_start_fail",
    9: "main_relay_fail",
    10: "inverter_output_voltage_sensor_error",
    11: "grid_voltage_sensor_error",
    12: "inverter_output_current_sensor_error",
    13: "grid_current_sensor_error",
    14: "load_current_sensor_error",
    15: "grid_over_current",
}

INVERTER_ERROR_2_BITS: dict[int, str] = {
    0: "radiator_over_temperature",
    1: "solar_charger_battery_voltage_class_error",
    2: "solar_charger_current_sensor_error",
    3: "solar_charger_current_uncontrollable",
    4: "grid_voltage_low",
    5: "grid_voltage_high",
    6: "grid_under_frequency",
    7: "grid_over_frequency",
    8: "inverter_over_current",
    9: "bus_voltage_low",
    10: "inverter_soft_start_fail",
    11: "dc_offset_high",
    12: "battery_open",
    13: "control_current_sensor_error",
    14: "inverter_voltage_low",
}

INVERTER_WARNING_1_BITS: dict[int, str] = {
    0: "fan_warning",
    1: "fan2_warning",
    2: "battery_overcharged",
    3: "battery_low_warning",
    4: "overload_warning",
    5: "output_power_derating",
    6: "solar_charger_stop_low_battery",
    7: "solar_charger_stop_high_pv",
    8: "solar_charger_stop_overload",
    9: "solar_charger_over_temperature",
    10: "pv_charger_comm_error",
}


def decode_system_setting_flags(raw: int | None) -> dict[str, bool] | None:
    if raw is None:
        return None
    unsigned = raw & 0xFFFF
    return {name: bool(unsigned & mask) for mask, name in SYSTEM_SETTING_BITS.items()}


def _decode_bit_flags(
    raw: int | None,
    bit_map: dict[int, str],
    *,
    prefix: str,
    severity: str = "error",
    info_codes: set[str] | None = None,
) -> list[dict[str, Any]]:
    if raw is None or raw == 0:
        return []
    unsigned = raw & 0xFFFF
    flags: list[dict[str, Any]] = []
    for bit in range(16):
        if unsigned & (1 << bit):
            code = bit_map.get(bit, f"{prefix}_bit_{bit}")
            item_severity = "info" if info_codes and code in info_codes else severity
            flags.append({"bit": bit, "code": code, "severity": item_severity})
    return flags


def signed16(value: int) -> int:
    value &= 0xFFFF
    return value - 0x10000 if value & 0x8000 else value


def value(registers: list[int] | None, index: int, *, signed: bool = True) -> int | None:
    if registers is None or index >= len(registers):
        return None
    return signed16(registers[index]) if signed else registers[index]


def scaled(registers: list[int] | None, index: int, factor: float) -> float | None:
    raw = value(registers, index)
    return None if raw is None else round(raw * factor, 3)


def version(registers: list[int] | None, index: int) -> str | None:
    raw = value(registers, index)
    if raw is None:
        return None
    if raw == 0:
        return "1.00.00"
    return f"{raw // 10000}.{(raw // 100) % 100:02}.{raw % 100:02}"


def _model(registers: list[int] | None) -> str | None:
    machine_type = value(registers, 0)
    software_raw = value(registers, 4)
    if machine_type == 1600:
        return "PC1600"
    if machine_type == 1800:
        return "PV1800" if (software_raw or 0) > 20000 else "PH1800"
    if machine_type == 3000:
        return "PH3000"
    if machine_type == 3500:
        return "PV3500"
    return f"MUST ({machine_type})" if machine_type is not None else None


def decode_identity(registers: list[int] | None) -> dict[str, Any] | None:
    if not registers:
        return None
    serial_number = None
    if len(registers) > 2:
        serial_number = f"{registers[1]:04X}{registers[2]:04X}"
    return {
        "model": _model(registers),
        "machine_type_code": value(registers, 0),
        "serial_number": serial_number,
        "hardware_version": version(registers, 3),
        "software_version": version(registers, 4),
        "battery_voltage_raw": value(registers, 8),
        "inverter_voltage_raw": value(registers, 9),
        "grid_voltage_raw": value(registers, 10),
        "bus_voltage_raw": value(registers, 11),
        "control_current_raw": value(registers, 12),
        "inverter_current_raw": value(registers, 13),
        "grid_current_raw": value(registers, 14),
        "load_current_raw": value(registers, 15),
    }


def decode_charger_status(registers: list[int] | None) -> dict[str, Any] | None:
    if not registers:
        return None
    work_state_code = value(registers, 0)
    mppt_state_code = value(registers, 1)
    charging_state_code = value(registers, 2)
    pv_voltage_v = scaled(registers, 4, 0.1)
    error_code = value(registers, 12, signed=False)
    warning_code = value(registers, 13, signed=False)
    info_codes = {"pv_voltage_low"} if (pv_voltage_v is None or pv_voltage_v <= 0) else None
    return {
        "work_state_code": work_state_code,
        "work_state_label": CHARGER_WORK_STATES.get(work_state_code) if work_state_code is not None else None,
        "mppt_state_code": mppt_state_code,
        "mppt_state_label": MPPT_STATES.get(mppt_state_code) if mppt_state_code is not None else None,
        "charging_state_code": charging_state_code,
        "charging_state_label": CHARGING_STATES.get(charging_state_code) if charging_state_code is not None else None,
        "pv_voltage_v": pv_voltage_v,
        "battery_voltage_v": scaled(registers, 5, 0.1),
        "charger_current_a": scaled(registers, 6, 0.1),
        "charger_power_w": value(registers, 7),
        "radiator_temperature_c": value(registers, 8),
        "external_temperature_c": value(registers, 9),
        "battery_relay_code": value(registers, 10),
        "pv_relay_code": value(registers, 11),
        "error_code": error_code,
        "warning_code": warning_code,
        "error_flags": _decode_bit_flags(
            error_code,
            CHARGER_ERROR_BITS,
            prefix="charger_error",
            severity="error",
            info_codes=info_codes,
        ),
        "warning_flags": _decode_bit_flags(
            warning_code,
            CHARGER_WARNING_BITS,
            prefix="charger_warning",
            severity="warning",
        ),
        "battery_voltage_grade_code": value(registers, 14),
        "rated_current_a": scaled(registers, 15, 0.1),
        "accumulated_power_wh": _accumulated_energy_wh(registers, 16),
        "accumulated_time": _time_value(registers, 18),
    }


def decode_inverter_status(registers: list[int] | None) -> dict[str, Any] | None:
    if not registers:
        return None
    work_state_code = value(registers, 0)
    error_1 = value(registers, 60, signed=False)
    error_2 = value(registers, 61, signed=False)
    error_3 = value(registers, 62, signed=False)
    warning_1 = value(registers, 64, signed=False)
    warning_2 = value(registers, 65, signed=False)
    inverter_error_flags = (
        _decode_bit_flags(error_1, INVERTER_ERROR_1_BITS, prefix="inverter_error_1", severity="error")
        + _decode_bit_flags(error_2, INVERTER_ERROR_2_BITS, prefix="inverter_error_2", severity="error")
        + _decode_bit_flags(error_3, {}, prefix="inverter_error_3", severity="error")
    )
    inverter_warning_flags = (
        _decode_bit_flags(warning_1, INVERTER_WARNING_1_BITS, prefix="inverter_warning_1", severity="warning")
        + _decode_bit_flags(warning_2, {}, prefix="inverter_warning_2", severity="warning")
    )
    return {
        "work_state_code": work_state_code,
        "work_state_label": INVERTER_WORK_STATES.get(work_state_code) if work_state_code is not None else None,
        "ac_voltage_grade_code": value(registers, 1),
        "rated_power_w": value(registers, 2),
        "battery_voltage_v": scaled(registers, 4, 0.1),
        "inverter_voltage_v": scaled(registers, 5, 0.1),
        "grid_voltage_v": scaled(registers, 6, 0.1),
        "bus_voltage_v": scaled(registers, 7, 0.1),
        "control_current_a": scaled(registers, 8, 0.1),
        "inverter_current_a": scaled(registers, 9, 0.1),
        "grid_current_a": scaled(registers, 10, 0.1),
        "load_current_a": scaled(registers, 11, 0.1),
        "inverter_power_w": value(registers, 12),
        "grid_power_w": value(registers, 13),
        "load_power_w": value(registers, 14),
        "load_percent": value(registers, 15),
        "inverter_apparent_power_va": value(registers, 16),
        "grid_apparent_power_va": value(registers, 17),
        "load_apparent_power_va": value(registers, 18),
        "inverter_reactive_power_var": value(registers, 20),
        "grid_reactive_power_var": value(registers, 21),
        "load_reactive_power_var": value(registers, 22),
        "inverter_frequency_hz": scaled(registers, 24, 0.01),
        "grid_frequency_hz": scaled(registers, 25, 0.01),
        "inverter_max_number": value(registers, 28),
        "combine_type_code": value(registers, 29),
        "inverter_number": value(registers, 30),
        "ac_radiator_temperature_c": value(registers, 32),
        "transformer_temperature_c": value(registers, 33),
        "dc_radiator_temperature_c": value(registers, 34),
        "inverter_relay_code": value(registers, 36),
        "grid_relay_code": value(registers, 37),
        "load_relay_code": value(registers, 38),
        "n_line_relay_code": value(registers, 39),
        "dc_relay_code": value(registers, 40),
        "earth_relay_code": value(registers, 41),
        "accumulated_charger_power_wh": _accumulated_energy_wh(registers, 44),
        "accumulated_discharger_power_wh": _accumulated_energy_wh(registers, 46),
        "accumulated_buy_power_wh": _accumulated_energy_wh(registers, 48),
        "accumulated_sell_power_wh": _accumulated_energy_wh(registers, 50),
        "accumulated_load_power_wh": _accumulated_energy_wh(registers, 52),
        "accumulated_self_use_power_wh": _accumulated_energy_wh(registers, 54),
        "accumulated_pv_sell_power_wh": _accumulated_energy_wh(registers, 56),
        "accumulated_grid_charger_power_wh": _accumulated_energy_wh(registers, 58),
        "error_message_1": error_1,
        "error_message_2": error_2,
        "error_message_3": error_3,
        "warning_message_1": warning_1,
        "warning_message_2": warning_2,
        "error_flags": inverter_error_flags,
        "warning_flags": inverter_warning_flags,
        "serial_number": _register_pair_hex(registers, 68),
        "hardware_version": version(registers, 70),
        "software_version": version(registers, 71),
        "battery_power_w": value(registers, 72),
        "battery_current_raw": value(registers, 73),
        "battery_voltage_grade_code": value(registers, 74),
        "rated_power_w_from_status": value(registers, 76),
        "communication_protocol_version": version(registers, 77),
        "arrow_flag": value(registers, 78),
    }


def decode_charger_config(registers: list[int] | None) -> dict[str, Any] | None:
    if not registers:
        return None
    battery_type_code = value(registers, 9)
    return {
        "charger_work_enabled": bool(value(registers, 0)),
        "absorb_voltage_v": scaled(registers, 1, 0.1),
        "float_voltage_v": scaled(registers, 2, 0.1),
        "absorption_voltage_v": scaled(registers, 3, 0.1),
        "battery_low_voltage_v": scaled(registers, 4, 0.1),
        "battery_high_voltage_v": scaled(registers, 6, 0.1),
        "max_charger_current_a": scaled(registers, 7, 0.1),
        "absorb_charger_current_a": scaled(registers, 8, 0.1),
        "battery_type_code": battery_type_code,
        "battery_type_label": BATTERY_TYPES.get(battery_type_code) if battery_type_code is not None else None,
        "battery_capacity_ah": value(registers, 10),
        "remove_accumulated_data_code": value(registers, 11),
        "equalization_enabled": bool(value(registers, 17)),
        "equalization_voltage_v": scaled(registers, 18, 0.1),
        "equalization_time_min": value(registers, 20),
        "equalization_timeout_min": value(registers, 21),
        "equalization_interval_days": value(registers, 22),
        "equalization_immediate_code": value(registers, 23),
    }


def decode_inverter_config(registers: list[int] | None) -> dict[str, Any] | None:
    if not registers:
        return None
    energy_use_mode_code = value(registers, 8)
    grid_protect_standard_code = value(registers, 10)
    solar_use_aim_code = value(registers, 11)
    system_setting_code = value(registers, 41, signed=False)
    charger_source_priority_code = value(registers, 42)
    solar_power_balance_code = value(registers, 43)
    return {
        "offgrid_work_enabled": bool(value(registers, 0)),
        "output_voltage_v": scaled(registers, 1, 0.1),
        "output_frequency_hz": scaled(registers, 2, 0.01),
        "search_mode_enabled": bool(value(registers, 3)),
        "discharge_to_grid_enabled": bool(value(registers, 7)),
        "energy_use_mode_code": energy_use_mode_code,
        "energy_use_mode_label": ENERGY_USE_MODES.get(energy_use_mode_code) if energy_use_mode_code is not None else None,
        "grid_protect_standard_code": grid_protect_standard_code,
        "grid_protect_standard_label": (
            GRID_PROTECT_STANDARDS.get(grid_protect_standard_code) if grid_protect_standard_code is not None else None
        ),
        "solar_use_aim_code": solar_use_aim_code,
        "solar_use_aim_label": SOLAR_USE_AIMS.get(solar_use_aim_code) if solar_use_aim_code is not None else None,
        "max_discharger_current_a": scaled(registers, 12, 0.1),
        "normal_voltage_point_v": scaled(registers, 17, 0.1),
        "start_sell_voltage_point_v": scaled(registers, 18, 0.1),
        "grid_max_charger_current_a": scaled(registers, 24, 0.1),
        "battery_low_voltage_v": scaled(registers, 26, 0.1),
        "battery_high_voltage_v": scaled(registers, 27, 0.1),
        "max_combine_charger_current_a": scaled(registers, 31, 0.1),
        "system_setting_code": system_setting_code,
        "system_setting_flags": decode_system_setting_flags(system_setting_code),
        "charger_source_priority_code": charger_source_priority_code,
        "charger_source_priority_label": (
            CHARGER_SOURCE_PRIORITIES.get(charger_source_priority_code)
            if charger_source_priority_code is not None
            else None
        ),
        "solar_power_balance_code": solar_power_balance_code,
        "solar_power_balance_label": (
            SOLAR_POWER_BALANCES.get(solar_power_balance_code) if solar_power_balance_code is not None else None
        ),
        "raw_register_count": len(registers),
    }


def compute_autonomy_estimate(
    *,
    metrics: dict[str, Any],
    inverter: dict[str, Any] | None,
    charger_config: dict[str, Any] | None,
    inverter_config: dict[str, Any] | None,
) -> dict[str, Any]:
    battery_voltage_v = metrics.get("battery_voltage_v")
    battery_power_w = metrics.get("battery_power_w")
    grid_voltage_v = metrics.get("grid_voltage_v")
    load_power_w = metrics.get("load_power_w")

    cutoff = (
        (inverter_config or {}).get("battery_low_voltage_v")
        or (charger_config or {}).get("battery_low_voltage_v")
        or 24.0
    )
    full_v = (charger_config or {}).get("float_voltage_v") or 27.0
    capacity_ah = (charger_config or {}).get("battery_capacity_ah") or 200
    grade_v = (inverter or {}).get("battery_voltage_grade_code") or 24

    discharging = bool(
        (battery_power_w is not None and battery_power_w > 20)
        or (grid_voltage_v is not None and grid_voltage_v < 50 and load_power_w is not None and load_power_w > 0)
    )

    remaining_percent: float | None = None
    if battery_voltage_v is not None:
        span = max(0.5, float(full_v) - float(cutoff))
        fraction = max(0.0, min(1.0, (float(battery_voltage_v) - float(cutoff)) / span))
        remaining_percent = round(fraction * 100.0, 1)
    else:
        fraction = None

    draw_w: float | None = None
    if battery_power_w is not None and battery_power_w > 20:
        draw_w = float(battery_power_w)
    elif discharging and load_power_w is not None and load_power_w > 0:
        draw_w = float(load_power_w) * 1.15

    estimated_minutes: int | None = None
    if discharging and fraction is not None and draw_w is not None and draw_w > 0:
        usable_wh = float(capacity_ah) * float(grade_v) * 0.85 * fraction
        estimated_minutes = max(0, int(round((usable_wh / draw_w) * 60.0)))

    return {
        "discharging": discharging,
        "estimated_minutes": estimated_minutes,
        "remaining_percent_estimate": remaining_percent,
        "discharge_power_w": round(draw_w, 1) if draw_w is not None else None,
        "cutoff_voltage_v": float(cutoff),
        "capacity_ah": int(capacity_ah),
        "method": "voltage_band_estimate",
    }


def decode_snapshot(
    *,
    sections: dict[str, list[int]],
    captured_at: str,
    source: dict[str, Any],
    errors: dict[str, str],
    latency_ms: float,
) -> dict[str, Any]:
    identity = decode_identity(sections.get("identity"))
    charger = decode_charger_status(sections.get("charger_status"))
    inverter = decode_inverter_status(sections.get("inverter_status"))
    charger_config = decode_charger_config(sections.get("charger_config"))
    inverter_config = decode_inverter_config(sections.get("inverter_config"))

    def first(*values: Any) -> Any:
        return next((item for item in values if item is not None), None)

    metrics = {
        "battery_voltage_v": first(
            inverter and inverter.get("battery_voltage_v"),
            charger and charger.get("battery_voltage_v"),
        ),
        "pv_voltage_v": charger and charger.get("pv_voltage_v"),
        "pv_current_a": charger and charger.get("charger_current_a"),
        "pv_power_w": charger and charger.get("charger_power_w"),
        "inverter_voltage_v": first(
            inverter and inverter.get("inverter_voltage_v"),
            identity and _raw_tenths(identity.get("inverter_voltage_raw")),
        ),
        "grid_voltage_v": first(
            inverter and inverter.get("grid_voltage_v"),
            identity and _raw_tenths(identity.get("grid_voltage_raw")),
        ),
        "bus_voltage_v": inverter and inverter.get("bus_voltage_v"),
        "inverter_current_a": inverter and inverter.get("inverter_current_a"),
        "grid_current_a": inverter and inverter.get("grid_current_a"),
        "load_current_a": inverter and inverter.get("load_current_a"),
        "inverter_power_w": inverter and inverter.get("inverter_power_w"),
        "grid_power_w": inverter and inverter.get("grid_power_w"),
        "load_power_w": inverter and inverter.get("load_power_w"),
        "load_percent": inverter and inverter.get("load_percent"),
        "inverter_frequency_hz": inverter and inverter.get("inverter_frequency_hz"),
        "grid_frequency_hz": inverter and inverter.get("grid_frequency_hz"),
        "battery_power_w": inverter and inverter.get("battery_power_w"),
        "ac_radiator_temperature_c": inverter and inverter.get("ac_radiator_temperature_c"),
        "transformer_temperature_c": inverter and inverter.get("transformer_temperature_c"),
        "dc_radiator_temperature_c": inverter and inverter.get("dc_radiator_temperature_c"),
        "rated_power_w": first(
            inverter and inverter.get("rated_power_w_from_status"),
            inverter and inverter.get("rated_power_w"),
        ),
    }

    autonomy = compute_autonomy_estimate(
        metrics=metrics,
        inverter=inverter,
        charger_config=charger_config,
        inverter_config=inverter_config,
    )

    return {
        "captured_at": captured_at,
        "source": source,
        "connection": {
            "status": "degraded" if errors else "online",
            "latency_ms": latency_ms,
            "section_errors": errors,
        },
        "identity": identity,
        "status": {
            "charger": charger,
            "inverter": inverter,
        },
        "metrics": metrics,
        "autonomy": autonomy,
        "configuration": {
            "charger": charger_config,
            "inverter": inverter_config,
        } if charger_config is not None or inverter_config is not None else None,
        "raw": sections,
    }


def _raw_tenths(raw: int | None) -> float | None:
    return None if raw is None else round(raw * 0.1, 3)


def _register_pair_hex(registers: list[int] | None, index: int) -> str | None:
    if registers is None or index + 1 >= len(registers):
        return None
    return f"{registers[index]:04X}{registers[index + 1]:04X}"


def _accumulated_energy_wh(registers: list[int] | None, index: int) -> float | None:
    """Decode PV1800 accumulated energy words and normalize them to Wh."""
    if registers is None or index + 1 >= len(registers):
        return None
    # The device stores decimal high/low words: 1000 kWh for high and 0.1 kWh for low.
    return float(registers[index] * 1_000_000 + registers[index + 1] * 100)


def _time_value(registers: list[int] | None, index: int) -> str | None:
    """Format PV charger accumulated time as days:hours:minutes."""
    if registers is None or index + 2 >= len(registers):
        return None
    return f"{registers[index]:02}:{registers[index + 1]:02}:{registers[index + 2]:02}"
