package com.mummyfoods.service;

import java.util.List;

import com.mummyfoods.dto.AddressRequest;
import com.mummyfoods.dto.AddressResponse;

public interface AddressService {

    AddressResponse addAddress(AddressRequest request);

    List<AddressResponse> getMyAddresses();

    AddressResponse getAddressById(Long addressId);

    AddressResponse updateAddress(Long addressId, AddressRequest request);

    void deleteAddress(Long addressId);

}