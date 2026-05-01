import { Menu, MenuButton, MenuItems, MenuItem } from '@headlessui/react'
import { useState } from 'react';

const CurrencyField = ({ options, selectedCurrency, onChange }) => {

    return (
        <Menu as="div" className="relative inline-block text-left overflow-visible rounded-2xl">
            <MenuButton className="inline-flex justify-center w-20 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
                {selectedCurrency}
                <svg className="w-5 h-5 ml-2 -mr-1" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                </svg>
            </MenuButton>
            <MenuItems className="absolute left-0 mt-2 w-20 origin-top-right bg-white border border-gray-200 rounded-md shadow-lg outline-none">
                {options.map((currency) => (
                    <MenuItem key={currency}>
                        {({ focus }) => (
                            <button className={`${focus ? 'bg-gray-100' : ''} block w-full px-4 py-2 text-left`} onClick={() => onChange(currency)}>
                                {currency}
                            </button>
                        )}
                    </MenuItem>
                ))}
            </MenuItems>
        </Menu>
    )
}

export default CurrencyField;